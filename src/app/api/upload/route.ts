import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, isMongoConfigured } from '@/lib/db';
import {
  CloudinaryApiError,
  deleteCloudinaryImage,
  isCloudinaryConfigured,
  uploadImageBufferToCloudinary,
} from '@/lib/cloudinary';
import {
  exceedsProductImageDimensionLimit,
  hasImageSignature,
  readImageDimensions,
} from '@/lib/productImageValidation';
import {
  MAX_PRODUCT_UPLOAD_BYTES,
} from '@/lib/productImageRules';
import { hasCloudinaryImageReferences } from '@/services/cloudinaryImageReferences';
import { AdminUploadRateLimitModel } from '@/models/AdminUploadRateLimit';

const MAX_OTHER_FILE_BYTES = 20 * 1024 * 1024;
const MAX_CATEGORY_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const UPLOAD_WINDOW_MS = 60 * 1000;
const MAX_UPLOADS_PER_WINDOW = 30;
const inMemoryUploadCounts = new Map<string, { windowId: number; count: number }>();

async function consumeUploadSlot(
  adminId: string,
  now = Date.now()
): Promise<{ allowed: boolean; retryAfter: number }> {
  const windowId = Math.floor(now / UPLOAD_WINDOW_MS);
  const retryAfter = Math.max(1, Math.ceil(((windowId + 1) * UPLOAD_WINDOW_MS - now) / 1000));

  if (isMongoConfigured()) {
    await connectDB();
    const key = `admin-upload:${adminId}:${windowId}`;
    try {
      const rateLimit = await AdminUploadRateLimitModel.findOneAndUpdate(
        { _id: key },
        {
          $inc: { count: 1 },
          $setOnInsert: { expiresAt: new Date((windowId + 2) * UPLOAD_WINDOW_MS) },
        },
        { new: true, upsert: true }
      )
        .select('count')
        .lean();
      return { allowed: (rateLimit?.count ?? 0) <= MAX_UPLOADS_PER_WINDOW, retryAfter };
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        const rateLimit = await AdminUploadRateLimitModel.findOneAndUpdate(
          { _id: key },
          { $inc: { count: 1 } },
          { new: true }
        )
          .select('count')
          .lean();
        return { allowed: (rateLimit?.count ?? 0) <= MAX_UPLOADS_PER_WINDOW, retryAfter };
      }
      throw error;
    }
  }

  const current = inMemoryUploadCounts.get(adminId);
  const count = current?.windowId === windowId ? current.count + 1 : 1;
  inMemoryUploadCounts.set(adminId, { windowId, count });
  return { allowed: count <= MAX_UPLOADS_PER_WINDOW, retryAfter };
}

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const uploadLimit = await consumeUploadSlot(auth.session.userId);
    if (!uploadLimit.allowed) {
      return NextResponse.json(
        { error: 'Upload limit reached. Try again in a minute.' },
        { status: 429, headers: { 'Retry-After': String(uploadLimit.retryAfter) } }
      );
    }

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        {
          error:
            'Cloudinary credentials are not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET or paste an HTTPS image URL.',
          code: 'CLOUDINARY_NOT_CONFIGURED',
        },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const requestedFolder = formData.get('folder');
    let folder = 'starry-jewellery';

    if (typeof requestedFolder === 'string' && requestedFolder.trim()) {
      if (
        !/^starry-jewellery\/(?:products|categories|wedding\/[a-z0-9]+(?:-[a-z0-9]+)*)$/.test(
          requestedFolder
        )
      ) {
        return NextResponse.json(
          { error: 'Images must use an approved folder under starry-jewellery.' },
          { status: 400 }
        );
      }
      folder = requestedFolder;
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }

    if (file.size === 0) {
      return NextResponse.json({ error: 'The selected image is empty.' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported image format. Use JPEG, PNG, WebP, or AVIF.' },
        { status: 400 }
      );
    }

    const maxFileBytes =
      folder === 'starry-jewellery/products'
        ? MAX_PRODUCT_UPLOAD_BYTES
        : folder === 'starry-jewellery/categories'
          ? MAX_CATEGORY_FILE_BYTES
          : MAX_OTHER_FILE_BYTES;
    if (file.size > maxFileBytes) {
      return NextResponse.json(
        {
          error:
            folder === 'starry-jewellery/products'
              ? 'Compressed product images must be 4 MB or smaller.'
              : `Image size must be ${Math.floor(maxFileBytes / (1024 * 1024))} MB or smaller.`,
        },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    if (!hasImageSignature(buffer, file.type)) {
      return NextResponse.json(
        { error: 'Image content does not match its declared file type.' },
        { status: 400 }
      );
    }
    const dimensions = readImageDimensions(buffer, file.type);
    if (!dimensions) {
      return NextResponse.json(
        { error: 'Could not read image dimensions. Upload a valid image file.' },
        { status: 400 }
      );
    }
    if (exceedsProductImageDimensionLimit(dimensions)) {
      return NextResponse.json(
        { error: 'Image dimensions must be no larger than 8000 × 8000 pixels.' },
        { status: 400 }
      );
    }
    const uploaded = await uploadImageBufferToCloudinary(buffer, folder);

    return NextResponse.json({ url: uploaded.url, publicId: uploaded.publicId }, { status: 201 });
  } catch (err) {
    if (err instanceof CloudinaryApiError) {
      return NextResponse.json(
        { error: `Cloudinary upload failed: ${err.message}` },
        { status: 502 }
      );
    }
    return handleApiError(err, 'Failed to upload image.');
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    const body = (await request.json()) as { publicId?: unknown };
    if (
      typeof body.publicId !== 'string' ||
      !/^starry-jewellery\/(?:[A-Za-z0-9_-]+|(?:products|categories)\/[A-Za-z0-9_-]+|wedding\/[a-z0-9]+(?:-[a-z0-9]+)*\/[A-Za-z0-9_-]+)$/.test(
        body.publicId
      )
    ) {
      return NextResponse.json({ error: 'Invalid Cloudinary image identifier.' }, { status: 400 });
    }
    if (!isCloudinaryConfigured()) {
      return NextResponse.json({ error: 'Cloudinary is not configured.' }, { status: 503 });
    }
    if (!isMongoConfigured()) {
      return NextResponse.json(
        { error: 'Database is required to verify image references before deletion.' },
        { status: 503 }
      );
    }
    if (await hasCloudinaryImageReferences(body.publicId)) {
      return NextResponse.json(
        { error: 'This image is still referenced by a product or category.' },
        { status: 409 }
      );
    }
    if (!(await deleteCloudinaryImage(body.publicId))) {
      return NextResponse.json({ error: 'Could not delete the category image.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof CloudinaryApiError) {
      return NextResponse.json({ error: `Cloudinary delete failed: ${error.message}` }, { status: 502 });
    }
    return handleApiError(error, 'Failed to delete the category image.');
  }
}

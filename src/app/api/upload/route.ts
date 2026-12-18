import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import {
  CloudinaryApiError,
  deleteCloudinaryImage,
  isCloudinaryConfigured,
  uploadImageBufferToCloudinary,
} from '@/lib/cloudinary';

const MAX_FILE_BYTES = 20 * 1024 * 1024;
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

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

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: 'Image size must be 20 MB or smaller.' },
        { status: 400 }
      );
    }

    let folder = 'starry-jewellery';
    if (typeof requestedFolder === 'string' && requestedFolder.trim()) {
      if (
        !/^starry-jewellery\/(?:wedding\/[a-z0-9]+(?:-[a-z0-9]+)*|categories)$/.test(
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

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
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
      !/^starry-jewellery\/categories\/[A-Za-z0-9_-]+$/.test(body.publicId)
    ) {
      return NextResponse.json({ error: 'Invalid category image identifier.' }, { status: 400 });
    }
    if (!isCloudinaryConfigured()) {
      return NextResponse.json({ error: 'Cloudinary is not configured.' }, { status: 503 });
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

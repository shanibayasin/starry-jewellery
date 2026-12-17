import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import {
  deleteCloudinaryImage,
  CloudinaryApiError,
  getCloudinaryImageByPublicId,
  isCloudinaryConfigured,
  listCloudinaryImages,
} from '@/lib/cloudinary';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import {
  clearCloudinaryImageReferences,
  findCloudinaryImageReferences,
  findCloudinaryImageReferencesForAssets,
} from '@/services/mediaLibraryService';

const deleteSchema = z.object({
  publicId: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .regex(/^[A-Za-z0-9][A-Za-z0-9_./-]*$/, 'Invalid Cloudinary public ID.')
    .refine((value) => !value.includes('..') && !value.includes('//'), 'Invalid Cloudinary public ID.'),
  confirmUsed: z.boolean().default(false),
});

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();
    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        { error: 'Cloudinary credentials are not configured.', code: 'CLOUDINARY_NOT_CONFIGURED' },
        { status: 503 }
      );
    }

    const cursor = request.nextUrl.searchParams.get('next_cursor') || undefined;
    const page = await listCloudinaryImages(cursor);
    const referencesById = await findCloudinaryImageReferencesForAssets(
      page.images.map((image) => image.publicId)
    );
    const assets = page.images.map((image) => ({
      ...image,
      references: referencesById.get(image.publicId) ?? [],
    }));

    return NextResponse.json(
      { assets, nextCursor: page.nextCursor },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    if (error instanceof CloudinaryApiError) {
      return NextResponse.json(
        { error: `Cloudinary API request failed: ${error.message}` },
        { status: 502 }
      );
    }
    return handleApiError(error, 'Failed to load the media library.');
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();
    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        { error: 'Cloudinary credentials are not configured.', code: 'CLOUDINARY_NOT_CONFIGURED' },
        { status: 503 }
      );
    }

    const parsed = deleteSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid image deletion request.' },
        { status: 400 }
      );
    }

    const { publicId, confirmUsed } = parsed.data;
    if (!(await getCloudinaryImageByPublicId(publicId))) {
      return NextResponse.json({ error: 'Cloudinary image not found.' }, { status: 404 });
    }

    const references = await findCloudinaryImageReferences(publicId);
    if (references.length > 0 && !confirmUsed) {
      return NextResponse.json(
        {
          error: 'This image is still referenced. Confirm deletion to replace its MongoDB references with a fallback image.',
          references,
        },
        { status: 409 }
      );
    }

    if (references.length > 0) {
      await clearCloudinaryImageReferences(publicId);
    }

    if (!(await deleteCloudinaryImage(publicId))) {
      return NextResponse.json(
        { error: 'Cloudinary did not delete the image. References were cleared; retry deletion.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, publicId, clearedReferences: references.length });
  } catch (error) {
    if (error instanceof CloudinaryApiError) {
      return NextResponse.json(
        { error: `Cloudinary API request failed: ${error.message}` },
        { status: 502 }
      );
    }
    return handleApiError(error, 'Failed to delete the image.');
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import {
  deleteCloudinaryImage,
  CloudinaryApiError,
  getCloudinaryImageByPublicId,
  isCloudinaryConfigured,
  listCloudinaryImages,
  searchCloudinaryImages,
} from '@/lib/cloudinary';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import {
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
    const search = request.nextUrl.searchParams.get('search')?.trim() ?? '';
    const page = search
      ? await searchCloudinaryImages(search, cursor)
      : await listCloudinaryImages(cursor);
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
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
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

    const { publicId } = parsed.data;
    if (!(await getCloudinaryImageByPublicId(publicId))) {
      return NextResponse.json({ error: 'Cloudinary image not found.' }, { status: 404 });
    }

    const references = await findCloudinaryImageReferences(publicId);
    if (references.length > 0) {
      return NextResponse.json(
        {
          error: 'This image is still in use. Remove or replace its references first; the Cloudinary asset was not deleted.',
          references,
        },
        { status: 409 }
      );
    }

    const latestReferences = await findCloudinaryImageReferences(publicId);
    if (latestReferences.length > 0) {
      return NextResponse.json(
        {
          error: 'This image became referenced before deletion. The Cloudinary asset was not deleted.',
          references: latestReferences,
        },
        { status: 409 }
      );
    }

    if (!(await deleteCloudinaryImage(publicId))) {
      return NextResponse.json(
        { error: 'Cloudinary did not delete the image. No database references were changed; retry deletion.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, publicId });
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

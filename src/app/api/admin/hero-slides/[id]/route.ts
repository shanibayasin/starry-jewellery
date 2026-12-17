import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { heroSlideUpdateSchema } from '@/lib/heroSlideValidation';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { CloudinaryApiError, deleteCloudinaryImage, isCloudinaryConfigured } from '@/lib/cloudinary';
import { deleteHeroSlide, listHeroSlides, updateHeroSlide } from '@/services/heroSlideService';
import {
  findCloudinaryImageReferences,
  type MediaImageReference,
} from '@/services/mediaLibraryService';

function rejectCrossOrigin(request: NextRequest): NextResponse | null {
  return verifySameOriginRequest(request)
    ? null
    : NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const originError = rejectCrossOrigin(request);
    if (originError) return originError;
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = heroSlideUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid hero slide.' },
        { status: 400 }
      );
    }
    if (Object.keys(parsed.data).length === 0) {
      return NextResponse.json({ error: 'At least one slide field is required.' }, { status: 400 });
    }
    const { id } = await context.params;
    const slide = await updateHeroSlide(id, parsed.data);
    if (!slide) return NextResponse.json({ error: 'Hero slide not found.' }, { status: 404 });
    return NextResponse.json({ slide });
  } catch (error) {
    return handleApiError(error, 'Failed to update hero slide.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const originError = rejectCrossOrigin(request);
    if (originError) return originError;
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const { id } = await context.params;
    const slide = (await listHeroSlides()).find((item) => item.id === id);
    if (!(await deleteHeroSlide(id))) {
      return NextResponse.json({ error: 'Hero slide not found.' }, { status: 404 });
    }

    const publicIds = [
      ...new Set(
        [slide?.imagePublicId, slide?.mobileImagePublicId].filter(
          (publicId): publicId is string => Boolean(publicId)
        )
      ),
    ];
    if (publicIds.length === 0) {
      return NextResponse.json({ ok: true });
    }
    if (!isCloudinaryConfigured()) {
      return NextResponse.json({
        ok: true,
        assetCleanupWarning: 'Hero slide was removed, but Cloudinary is not configured to delete its image.',
      });
    }

    const references: MediaImageReference[] = [];
    const cleanupWarnings: string[] = [];
    let assetDeleted = false;
    for (const publicId of publicIds) {
      const sharedReferences = await findCloudinaryImageReferences(publicId);
      if (sharedReferences.length > 0) {
        references.push(...sharedReferences);
        continue;
      }

      try {
        if (await deleteCloudinaryImage(publicId)) {
          assetDeleted = true;
        } else {
          cleanupWarnings.push('Cloudinary did not confirm image deletion.');
        }
      } catch (error) {
        const details = error instanceof CloudinaryApiError ? ` ${error.message}` : '';
        cleanupWarnings.push(`An unused Cloudinary image could not be deleted.${details}`);
      }
    }
    return NextResponse.json({
      ok: true,
      ...(references.length > 0 ? { assetRetained: true, references } : {}),
      ...(assetDeleted ? { assetDeleted: true } : {}),
      ...(cleanupWarnings.length > 0
        ? { assetCleanupWarning: `Hero slide was removed, but ${cleanupWarnings.join(' ')}` }
        : {}),
    });
  } catch (error) {
    return handleApiError(error, 'Failed to delete hero slide.');
  }
}

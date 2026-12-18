import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { isSafeImageUrl } from '@/lib/validators';
import { BRIDAL_ROOT_COLLECTION_SLUG } from '@/lib/bridalCatalog';
import { CollectionModel } from '@/models/Collection';
import { cleanupReplacedCloudinaryImage } from '@/services/cloudinaryImageReferences';
import { listCollections, updateCollection } from '@/services/collectionService';

const bannerUpdateSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).max(100).optional(),
  subtitle: z.string().trim().max(220).optional(),
  description: z.string().trim().max(1000).optional(),
  image: z.string().trim().min(1).refine(isSafeImageUrl).optional(),
  cloudinaryPublicId: z.string().trim().max(255).optional(),
  isActive: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const collections = await listCollections(true, 'bridal');
    return NextResponse.json(
      { banners: collections },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return handleApiError(error, 'Failed to load Bridal banners.');
  }
}

export async function PUT(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();
    await connectDB();

    const parsed = bannerUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid Bridal banner.' },
        { status: 400 }
      );
    }
    if (!mongoose.Types.ObjectId.isValid(parsed.data.id)) {
      return NextResponse.json({ error: 'Bridal banner not found.' }, { status: 404 });
    }
    const existing = await CollectionModel.findOne({
      _id: parsed.data.id,
      isBridalCollection: true,
    }).select('_id slug image cloudinaryPublicId').lean();
    if (!existing) return NextResponse.json({ error: 'Bridal banner not found.' }, { status: 404 });

    const previousPublicId = String(
      existing.cloudinaryPublicId ||
        extractCloudinaryPublicId(String(existing.image || ''))
    );
    const nextPublicId =
      typeof parsed.data.image === 'string'
        ? extractCloudinaryPublicId(parsed.data.image)
        : previousPublicId;
    const banner = await updateCollection(parsed.data.id, parsed.data);
    if (!banner) return NextResponse.json({ error: 'Bridal banner not found.' }, { status: 404 });

    const cleanupStatus = await cleanupReplacedCloudinaryImage(
      previousPublicId,
      nextPublicId
    );
    const cleanupWarning =
      cleanupStatus === 'referenced'
        ? 'Banner updated. The previous image was kept because another section still uses it.'
        : cleanupStatus === 'not-configured'
          ? 'Banner updated. The previous image remains in Cloudinary because Cloudinary is not configured.'
          : cleanupStatus === 'failed'
            ? 'Banner updated, but the previous image could not be verified or deleted from Cloudinary.'
            : undefined;

    revalidatePath('/collections/bridal', 'page');
    revalidatePath('/api/collections');
    return NextResponse.json({ banner, ...(cleanupWarning ? { cleanupWarning } : {}) });
  } catch (error) {
    return handleApiError(error, 'Failed to update Bridal banner.');
  }
}

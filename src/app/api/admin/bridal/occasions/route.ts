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
import { ProductModel } from '@/models/Product';
import { cleanupReplacedCloudinaryImage } from '@/services/cloudinaryImageReferences';
import {
  createCollection,
  deleteCollection,
  listCollections,
  updateCollection,
} from '@/services/collectionService';

const occasionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().max(160).optional(),
  subtitle: z.string().trim().max(220).optional().default(''),
  description: z.string().trim().max(1000).optional().default(''),
  image: z.string().trim().min(1).refine(isSafeImageUrl),
  cloudinaryPublicId: z.string().trim().max(255).optional(),
  displayOrder: z.coerce.number().int().min(0).max(999999).optional(),
  isActive: z.boolean().optional().default(true),
});
const occasionUpdateSchema = occasionSchema.omit({ slug: true }).partial();

function revalidateOccasionPages() {
  revalidatePath('/collections/bridal', 'page');
  revalidatePath('/api/collections');
}

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const occasions = await listCollections(true, 'wedding');
    return NextResponse.json({ occasions }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load Bridal wedding occasions.');
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();

    const parsed = occasionSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid wedding occasion.' },
        { status: 400 }
      );
    }
    const occasion = await createCollection({
      ...parsed.data,
      isBridalCollection: true,
      isWeddingOccasion: true,
      featuredOnHome: false,
      productIds: [],
    });
    revalidateOccasionPages();
    return NextResponse.json({ occasion }, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'Failed to create Bridal wedding occasion.');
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

    const body: unknown = await request.json();
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid wedding occasion data.' }, { status: 400 });
    }
    const record = body as Record<string, unknown>;
    const occasionId = typeof record.id === 'string' ? record.id : '';
    const fields = { ...record };
    delete fields.id;
    const parsed = occasionUpdateSchema.safeParse(fields);
    if (!occasionId || !parsed.success) {
      return NextResponse.json(
        { error: parsed.success ? 'A wedding occasion ID is required.' : parsed.error.issues[0]?.message },
        { status: 400 }
      );
    }
    if (!mongoose.Types.ObjectId.isValid(occasionId)) {
      return NextResponse.json({ error: 'Wedding occasion not found.' }, { status: 404 });
    }
    const existing = await CollectionModel.findOne({
      _id: occasionId,
      isBridalCollection: true,
      isWeddingOccasion: true,
      slug: { $ne: BRIDAL_ROOT_COLLECTION_SLUG },
    }).select('_id image cloudinaryPublicId').lean();
    if (!existing) {
      return NextResponse.json({ error: 'Wedding occasion not found.' }, { status: 404 });
    }
    const previousPublicId = String(
      existing.cloudinaryPublicId ||
        extractCloudinaryPublicId(String(existing.image || ''))
    );
    const nextPublicId =
      typeof parsed.data.image === 'string'
        ? extractCloudinaryPublicId(parsed.data.image)
        : previousPublicId;
    const occasion = await updateCollection(occasionId, {
      ...parsed.data,
      isBridalCollection: true,
      isWeddingOccasion: true,
      featuredOnHome: false,
    });
    if (!occasion) return NextResponse.json({ error: 'Wedding occasion not found.' }, { status: 404 });
    const cleanupStatus = await cleanupReplacedCloudinaryImage(
      previousPublicId,
      nextPublicId
    );
    revalidateOccasionPages();
    return NextResponse.json({
      occasion,
      ...(cleanupStatus === 'referenced'
        ? { cleanupWarning: 'Occasion updated. The previous image was kept because another section still uses it.' }
        : cleanupStatus === 'not-configured'
          ? { cleanupWarning: 'Occasion updated. The previous image remains in Cloudinary because Cloudinary is not configured.' }
          : cleanupStatus === 'failed'
            ? { cleanupWarning: 'Occasion updated, but the previous image could not be verified or deleted from Cloudinary.' }
            : {}),
    });
  } catch (error) {
    return handleApiError(error, 'Failed to update Bridal wedding occasion.');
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
    await connectDB();

    const body: unknown = await request.json();
    const id =
      typeof body === 'object' && body !== null && !Array.isArray(body) && 'id' in body
        ? body.id
        : undefined;
    if (typeof id !== 'string' || !id) {
      return NextResponse.json({ error: 'A wedding occasion ID is required.' }, { status: 400 });
    }
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Wedding occasion not found.' }, { status: 404 });
    }
    const occasion = await CollectionModel.findOne({
      _id: id,
      isBridalCollection: true,
      isWeddingOccasion: true,
      slug: { $ne: BRIDAL_ROOT_COLLECTION_SLUG },
    }).select('_id slug image cloudinaryPublicId').lean();
    if (!occasion) return NextResponse.json({ error: 'Wedding occasion not found.' }, { status: 404 });
    const previousPublicId = String(
      occasion.cloudinaryPublicId ||
        extractCloudinaryPublicId(String(occasion.image || ''))
    );

    await ProductModel.updateMany(
      {
        weddingEvents: occasion.slug,
        $or: [
          { collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG },
          { collectionSlugs: BRIDAL_ROOT_COLLECTION_SLUG },
        ],
      },
      { $pull: { weddingEvents: occasion.slug } }
    );
    await deleteCollection(id);
    const cleanupStatus = await cleanupReplacedCloudinaryImage(previousPublicId, '');
    revalidateOccasionPages();
    return NextResponse.json({
      ok: true,
      ...(cleanupStatus === 'referenced'
        ? { cleanupWarning: 'Occasion deleted. Its image was kept because another section still uses it.' }
        : cleanupStatus === 'not-configured'
          ? { cleanupWarning: 'Occasion deleted. Its image remains in Cloudinary because Cloudinary is not configured.' }
          : cleanupStatus === 'failed'
            ? { cleanupWarning: 'Occasion deleted, but its image could not be verified or deleted from Cloudinary.' }
            : {}),
    });
  } catch (error) {
    return handleApiError(error, 'Failed to delete Bridal wedding occasion.');
  }
}

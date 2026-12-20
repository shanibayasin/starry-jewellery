import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import mongoose from 'mongoose';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import {
  deleteCollection,
  updateCollection,
} from '@/services/collectionService';
import { z } from 'zod';
import { isSafeImageUrl, slugify } from '@/lib/validators';
import { CollectionModel } from '@/models/Collection';
import { BRIDAL_ROOT_COLLECTION_SLUG, isBridalCategorySlug } from '@/lib/bridalCatalog';

function revalidateCollectionPages() {
  revalidatePath('/', 'page');
  revalidatePath('/shop', 'page');
  revalidatePath('/collections/[slug]', 'page');
  revalidatePath('/api/collections');
}

const collectionUpdateSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  slug: z.string().trim().max(160).optional(),
  subtitle: z.string().trim().max(220).optional(),
  description: z.string().trim().max(1000).optional(),
  image: z.string().trim().min(1).refine(isSafeImageUrl).optional(),
  cloudinaryPublicId: z.string().trim().max(255).optional(),
  productIds: z.array(z.string()).optional(),
  displayOrder: z.coerce.number().int().min(0).max(999999).optional(),
  isActive: z.boolean().optional(),
  featuredOnHome: z.boolean().optional(),
  isBridalCollection: z.boolean().optional(),
  isWeddingOccasion: z.boolean().optional(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    await connectDB();
    const parsed = collectionUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid collection data.' }, { status: 400 });
    }
    const updatedSlug = parsed.data.slug ? slugify(parsed.data.slug) : '';
    if (
      parsed.data.isBridalCollection === true ||
      parsed.data.isWeddingOccasion === true ||
      updatedSlug === BRIDAL_ROOT_COLLECTION_SLUG ||
      (updatedSlug && isBridalCategorySlug(updatedSlug))
    ) {
      return NextResponse.json(
        { error: 'Manage Bridal collections in Bridal Management.' },
        { status: 400 }
      );
    }
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Collection not found.' }, { status: 404 });
    }
    const existing = await CollectionModel.findOne({ _id: id })
      .select('slug isBridalCollection isWeddingOccasion')
      .lean();
    if (
      !existing ||
      existing.isBridalCollection === true ||
      existing.isWeddingOccasion === true ||
      existing.slug === BRIDAL_ROOT_COLLECTION_SLUG
    ) {
      return NextResponse.json({ error: 'Collection not found.' }, { status: 404 });
    }
    const collection = await updateCollection(id, parsed.data);
    if (!collection) {
      return NextResponse.json({ error: 'Collection not found.' }, { status: 404 });
    }
    revalidateCollectionPages();
    return NextResponse.json({ collection });
  } catch (err) {
    return handleApiError(err, 'Failed to update collection.');
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(_request);
    if ('response' in auth) return auth.response;
    await connectDB();
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Collection not found.' }, { status: 404 });
    }
    const existing = await CollectionModel.findOne({ _id: id })
      .select('slug isBridalCollection isWeddingOccasion')
      .lean();
    if (
      !existing ||
      existing.isBridalCollection === true ||
      existing.isWeddingOccasion === true ||
      existing.slug === BRIDAL_ROOT_COLLECTION_SLUG
    ) {
      return NextResponse.json({ error: 'Collection not found.' }, { status: 404 });
    }
    const deleted = await deleteCollection(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Collection not found.' }, { status: 404 });
    }
    revalidateCollectionPages();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, 'Failed to delete collection.');
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, requireAdmin } from '@/lib/auth';
import { isMongoConfigured } from '@/lib/db';
import {
  createCollection,
  listCollections,
} from '@/services/collectionService';
import { z } from 'zod';
import { isSafeImageUrl, slugify } from '@/lib/validators';
import { BRIDAL_ROOT_COLLECTION_SLUG, isBridalCategorySlug } from '@/lib/bridalCatalog';

function revalidateCollectionPages() {
  revalidatePath('/', 'page');
  revalidatePath('/shop', 'page');
  revalidatePath('/collections/[slug]', 'page');
  revalidatePath('/api/collections');
}

const collectionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().max(160).optional(),
  subtitle: z.string().trim().max(220).optional(),
  description: z.string().trim().max(1000).optional(),
  image: z.string().trim().min(1).refine(isSafeImageUrl),
  cloudinaryPublicId: z.string().trim().max(255).optional(),
  productIds: z.array(z.string()).optional().default([]),
  displayOrder: z.coerce.number().int().min(0).max(999999).optional(),
  isActive: z.boolean().optional().default(true),
  featuredOnHome: z.boolean().optional().default(true),
  isBridalCollection: z.boolean().optional().default(false),
  isWeddingOccasion: z.boolean().optional().default(false),
});

export async function GET(request: NextRequest) {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json({ collections: [], source: 'static' });
    }
    const includeInactive = request.nextUrl.searchParams.get('includeInactive') === 'true';
    let canIncludeInactive = false;
    if (includeInactive) {
      canIncludeInactive = (await getAuthSession(request))?.role === 'admin';
    }
    const requestedKind = request.nextUrl.searchParams.get('kind');
    const kind =
      requestedKind === 'wedding' || requestedKind === 'bridal' || requestedKind === 'general'
        ? requestedKind
        : undefined;
    if (requestedKind && !kind) {
      return NextResponse.json({ error: 'Invalid collection scope.' }, { status: 400 });
    }
    const collections = await listCollections(canIncludeInactive, kind);
    return NextResponse.json(
      { collections, source: 'mongodb' },
      {
        headers: {
          'Cache-Control': includeInactive
            ? 'no-store, max-age=0'
            : 'public, s-maxage=30, stale-while-revalidate=120',
        },
      }
    );
  } catch (err) {
    return handleApiError(err, 'Failed to load collections.');
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = collectionSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid collection data.' },
        { status: 400 }
      );
    }
    const slug = slugify(parsed.data.slug ?? parsed.data.name);
    if (
      parsed.data.isBridalCollection ||
      parsed.data.isWeddingOccasion ||
      slug === BRIDAL_ROOT_COLLECTION_SLUG ||
      isBridalCategorySlug(slug)
    ) {
      return NextResponse.json(
        { error: 'Manage Bridal collections in Bridal Management.' },
        { status: 400 }
      );
    }
    const collection = await createCollection(parsed.data);
    revalidateCollectionPages();
    return NextResponse.json({ collection }, { status: 201 });
  } catch (err) {
    return handleApiError(err, 'Failed to create collection.');
  }
}

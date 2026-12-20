import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, requireAdmin } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { productInputSchema } from '@/lib/validators';
import { resolveCollectionSlug } from '@/services/collectionService';
import { createProduct, listNewArrivals, listProducts } from '@/services/productService';
import {
  BRIDAL_JEWELLERY_TYPES,
  BRIDAL_ROOT_COLLECTION_SLUG,
  isBridalCategoryRecord,
} from '@/lib/bridalCatalog';
import mongoose from 'mongoose';
import { CategoryModel } from '@/models/Category';

function revalidateProductPages() {
  revalidatePath('/', 'page');
  revalidatePath('/shop', 'page');
  revalidatePath('/product/[slug]', 'page');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/collections/[slug]', 'page');
  revalidatePath('/api/products');
}

function isBridalProductPayload(product: {
  collectionSlug?: string;
  collectionSlugs?: string[];
  weddingEvents?: string[];
  jewelleryTypes?: string[];
  bridalStyles?: string[];
}): boolean {
  return (
    product.collectionSlug === BRIDAL_ROOT_COLLECTION_SLUG ||
    product.collectionSlugs?.includes(BRIDAL_ROOT_COLLECTION_SLUG) === true ||
    (product.weddingEvents?.length ?? 0) > 0 ||
    (product.bridalStyles?.length ?? 0) > 0 ||
    product.jewelleryTypes?.some((type) =>
      BRIDAL_JEWELLERY_TYPES.some((bridalType) => bridalType.slug === type)
    ) === true
  );
}

async function isBridalCategoryAssignment(categoryValue: string): Promise<boolean> {
  const category = mongoose.Types.ObjectId.isValid(categoryValue)
    ? await CategoryModel.findById(categoryValue).select('slug isBridalCategory').lean()
    : await CategoryModel.findOne({ slug: categoryValue }).select('slug isBridalCategory').lean();
  return category ? isBridalCategoryRecord(category) : false;
}

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const includeInactiveRequested = sp.get('includeInactive') === 'true';
    const requestedScope = sp.get('scope');
    if (
      requestedScope &&
      requestedScope !== 'general' &&
      requestedScope !== 'bridal' &&
      requestedScope !== 'all'
    ) {
      return NextResponse.json({ error: 'Invalid product scope.' }, { status: 400 });
    }
    const scope =
      requestedScope === 'general' || requestedScope === 'bridal'
        ? requestedScope
        : requestedScope === 'all'
          ? undefined
          : 'general';
    let includeInactive = false;

    if (includeInactiveRequested) {
      const session = await getAuthSession(request);
      includeInactive = session?.role === 'admin';
    }

    const minPrice = sp.get('minPrice') ? Number(sp.get('minPrice')) : undefined;
    const maxPrice = sp.get('maxPrice') ? Number(sp.get('maxPrice')) : undefined;
    const minRating = sp.get('minRating') ? Number(sp.get('minRating')) : undefined;
    const page = sp.get('page') ? Number(sp.get('page')) : 1;
    const limit = sp.get('limit') ? Number(sp.get('limit')) : 24;
    const collectionParam = sp.get('collection');
    const collection = collectionParam
      ? await resolveCollectionSlug(collectionParam)
      : undefined;

    const query = {
      q: sp.get('q') ?? undefined,
      category: sp.get('category') ?? undefined,
      collection,
      jewelleryType: sp.get('jewelleryType') ?? undefined,
      gender: sp.get('gender') ?? undefined,
      productType: sp.get('productType') ?? undefined,
      minPrice: Number.isFinite(minPrice) ? minPrice : undefined,
      maxPrice: Number.isFinite(maxPrice) ? maxPrice : undefined,
      availability:
        (sp.get('availability') as 'all' | 'in-stock' | 'made-to-order') ?? 'all',
      discount:
        (sp.get('discount') as 'all' | 'discounted' | '10-plus') ?? 'all',
      minRating: Number.isFinite(minRating) ? minRating : undefined,
      featured: sp.get('featured') === 'true' ? true : undefined,
      isFeatured: sp.get('isFeatured') === 'true' ? true : undefined,
      isNewArrival: sp.get('isNewArrival') === 'true' ? true : undefined,
      sort:
        (sp.get('sort') as
          | 'featured'
          | 'newest'
          | 'price-asc'
          | 'price-desc'
          | 'best-selling'
          | 'discount-desc') ?? 'featured',
      page: Number.isFinite(page) ? page : 1,
      limit: Number.isFinite(limit) ? limit : 24,
      includeInactive,
      scope,
    } as const;
    const result =
      query.isNewArrival && !includeInactive && !query.scope
        ? await listNewArrivals({ limit: query.limit, page: query.page })
        : await listProducts(query);

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': includeInactive
          ? 'no-store, max-age=0'
          : 'public, s-maxage=30, stale-while-revalidate=120',
      },
    });
  } catch (err) {
    return handleApiError(err, 'Failed to fetch products.');
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }
    await connectDB();

    const body = await request.json();
    const parsed = productInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid product payload.' },
        { status: 400 }
      );
    }

    if (
      isBridalProductPayload(parsed.data) ||
      (await isBridalCategoryAssignment(parsed.data.category))
    ) {
      return NextResponse.json(
        { error: 'Manage Bridal products in Bridal Management.' },
        { status: 400 }
      );
    }

    const product = await createProduct(parsed.data);
    revalidateProductPages();
    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    return handleApiError(err, 'Failed to create product.');
  }
}

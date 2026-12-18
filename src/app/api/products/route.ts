import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, requireAdmin } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { productInputSchema } from '@/lib/validators';
import { resolveCollectionSlug } from '@/services/collectionService';
import { createProduct, listNewArrivals, listProducts } from '@/services/productService';

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const includeInactiveRequested = sp.get('includeInactive') === 'true';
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
    } as const;
    const result =
      query.isNewArrival && !includeInactive
        ? await listNewArrivals({ limit: query.limit, page: query.page })
        : await listProducts(query);

    return NextResponse.json(result, {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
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

    const body = await request.json();
    const parsed = productInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid product payload.' },
        { status: 400 }
      );
    }

    const product = await createProduct(parsed.data);
    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    return handleApiError(err, 'Failed to create product.');
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { BRIDAL_JEWELLERY_TYPES, BRIDAL_ROOT_COLLECTION_SLUG, isBridalCategoryRecord } from '@/lib/bridalCatalog';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { CollectionModel } from '@/models/Collection';
import { CategoryModel } from '@/models/Category';
import { bridalProductInputSchema } from '@/lib/validators';
import { createProduct, listProducts } from '@/services/productService';

async function validateBridalAssignments(
  categoryValue: string,
  weddingEvents: string[],
  jewelleryTypes: string[],
  bridalStyles: string[]
) {
  const category = await CategoryModel.findOne({
    $or: [{ _id: categoryValue }, { slug: categoryValue }],
  }).lean();
  if (
    !category ||
    category.isActive !== true ||
    category.isJewelleryStyle === true ||
    !isBridalCategoryRecord(category)
  ) {
    return { error: 'Select an active Bridal category.' as const };
  }
  if (jewelleryTypes.some((type) => !BRIDAL_JEWELLERY_TYPES.some((item) => item.slug === type))) {
    return { error: 'Select a supported Bridal jewellery type.' as const };
  }
  const occasions = weddingEvents.length
    ? await CollectionModel.find({
        slug: { $in: weddingEvents },
        isBridalCollection: true,
        isWeddingOccasion: true,
      }).select('slug').lean()
    : [];
  if (occasions.length !== new Set(weddingEvents).size) {
    return { error: 'Select valid Bridal wedding occasions.' as const };
  }
  const styles = bridalStyles.length
    ? await CategoryModel.find({
        slug: { $in: bridalStyles },
        isBridalCategory: true,
        isJewelleryStyle: true,
        isActive: true,
      })
        .select('slug')
        .lean()
    : [];
  if (
    bridalStyles.length !== new Set(bridalStyles).size ||
    styles.length !== bridalStyles.length
  ) {
    return { error: 'Select valid active Bridal jewellery styles.' as const };
  }
  return { category };
}

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();

    const searchParams = request.nextUrl.searchParams;
    const occasion = searchParams.get('occasion') ?? undefined;
    const result = await listProducts({
      q: searchParams.get('q') ?? undefined,
      collection: occasion || BRIDAL_ROOT_COLLECTION_SLUG,
      jewelleryType: searchParams.get('type') ?? undefined,
      isFeatured: searchParams.get('featured') === 'true' ? true : undefined,
      scope: 'bridal',
      includeInactive: true,
      page: Number(searchParams.get('page') ?? 1),
      limit: Number(searchParams.get('limit') ?? 100),
      sort: 'newest',
    });

    const status = searchParams.get('status');
    const products =
      status === 'active'
        ? result.products.filter((product) => product.isActive)
        : status === 'inactive'
          ? result.products.filter((product) => !product.isActive)
          : result.products;
    return NextResponse.json({ ...result, products });
  } catch (error) {
    return handleApiError(error, 'Failed to load Bridal products.');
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
    await connectDB();

    const parsed = bridalProductInputSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid Bridal product payload.' },
        { status: 400 }
      );
    }
    const assignments = await validateBridalAssignments(
      parsed.data.category,
      parsed.data.weddingEvents,
      parsed.data.jewelleryTypes,
      parsed.data.bridalStyles
    );
    if ('error' in assignments) {
      return NextResponse.json({ error: assignments.error }, { status: 400 });
    }

    const product = await createProduct({
      ...parsed.data,
      category: String(assignments.category._id),
      gender: 'Women',
      collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG,
      collectionSlugs: [BRIDAL_ROOT_COLLECTION_SLUG],
      isFeatured: parsed.data.isFeatured || parsed.data.featured,
    });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'Failed to create Bridal product.');
  }
}

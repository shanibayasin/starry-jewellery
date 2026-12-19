import { NextRequest, NextResponse } from 'next/server';
import { BRIDAL_JEWELLERY_TYPES, BRIDAL_ROOT_COLLECTION_SLUG, hasBridalProductAssignment, isBridalCategoryRecord } from '@/lib/bridalCatalog';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { CollectionModel } from '@/models/Collection';
import { CategoryModel } from '@/models/Category';
import {
  bridalProductUpdateSchema,
  productFeaturedUpdateSchema,
} from '@/lib/validators';
import { formatProductValidationIssues } from '@/lib/productValidationErrors';
import { ProductImageUpdateValidationError } from '@/lib/productImageUpdateValidation';
import { deleteProduct, getProductByIdOrSlug, updateProduct } from '@/services/productService';

type RouteContext = { params: Promise<{ id: string }> };

async function validateBridalUpdates(input: {
  category?: string;
  weddingEvents?: string[];
  jewelleryTypes?: string[];
  bridalStyles?: string[];
}, currentCategoryValue?: string, currentStyles: string[] = []) {
  let categoryId: string | undefined;
  if (input.category !== undefined) {
    const category = await CategoryModel.findOne({
      $or: [{ _id: input.category }, { slug: input.category }],
    }).lean();
    if (
      !category ||
      !isBridalCategoryRecord(category) ||
      category.isJewelleryStyle === true ||
      (category.isActive !== true &&
        category.slug !== currentCategoryValue &&
        String(category._id) !== currentCategoryValue)
    ) {
      return { error: 'Select an active Bridal category.' as const };
    }
    categoryId = String(category._id);
  }
  if (
    input.jewelleryTypes?.some(
      (type) => !BRIDAL_JEWELLERY_TYPES.some((item) => item.slug === type)
    )
  ) {
    return { error: 'Select a supported Bridal jewellery type.' as const };
  }
  if (input.weddingEvents) {
    const occasions = input.weddingEvents.length
      ? await CollectionModel.find({
          slug: { $in: input.weddingEvents },
          isBridalCollection: true,
          isWeddingOccasion: true,
        }).select('slug').lean()
      : [];
    if (occasions.length !== new Set(input.weddingEvents).size) {
      return { error: 'Select valid Bridal wedding occasions.' as const };
    }
  }
  if (input.bridalStyles) {
    const styles = input.bridalStyles.length
      ? await CategoryModel.find({
          slug: { $in: input.bridalStyles },
          isBridalCategory: true,
          isJewelleryStyle: true,
          $or: [{ isActive: true }, { slug: { $in: currentStyles } }],
        })
          .select('slug')
          .lean()
      : [];
    if (
      input.bridalStyles.length !== new Set(input.bridalStyles).size ||
      styles.length !== input.bridalStyles.length
    ) {
      return { error: 'Select valid active Bridal jewellery styles.' as const };
    }
  }
  return { categoryId };
}

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const { id } = await context.params;
    const product = await getProductByIdOrSlug(id, true);
    if (!product || !hasBridalProductAssignment(product)) {
      return NextResponse.json({ error: 'Bridal product not found.' }, { status: 404 });
    }
    return NextResponse.json({ product });
  } catch (error) {
    return handleApiError(error, 'Failed to load Bridal product.');
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();
    await connectDB();

    const { id } = await context.params;
    const current = await getProductByIdOrSlug(id, true);
    if (!current || !hasBridalProductAssignment(current)) {
      return NextResponse.json({ error: 'Bridal product not found.' }, { status: 404 });
    }
    const parsed = bridalProductUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        formatProductValidationIssues(parsed.error.issues, 'Invalid Bridal product update.'),
        { status: 400 }
      );
    }
    const assignments = await validateBridalUpdates(
      parsed.data,
      current.categoryId ?? current.category,
      current.bridalStyles ?? []
    );
    if ('error' in assignments) {
      return NextResponse.json({ error: assignments.error }, { status: 400 });
    }

    const updated = await updateProduct(id, {
      ...parsed.data,
      ...(assignments.categoryId ? { category: assignments.categoryId } : {}),
      gender: 'Women',
      collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG,
      collectionSlugs: [
        ...new Set([
          BRIDAL_ROOT_COLLECTION_SLUG,
          ...(current.collectionSlugs ?? []).filter(
            (slug) => slug !== BRIDAL_ROOT_COLLECTION_SLUG
          ),
        ]),
      ],
      ...(parsed.data.featured !== undefined || parsed.data.isFeatured !== undefined
        ? { isFeatured: parsed.data.isFeatured ?? parsed.data.featured }
        : {}),
    });
    if (!updated) return NextResponse.json({ error: 'Bridal product not found.' }, { status: 404 });
    return NextResponse.json({ product: updated });
  } catch (error) {
    if (error instanceof ProductImageUpdateValidationError) {
      return NextResponse.json(
        { error: error.message, fieldErrors: error.fieldErrors },
        { status: 400 }
      );
    }
    return handleApiError(error, 'Failed to update Bridal product.');
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();

    const { id } = await context.params;
    const current = await getProductByIdOrSlug(id, true);
    if (!current || !hasBridalProductAssignment(current)) {
      return NextResponse.json({ error: 'Bridal product not found.' }, { status: 404 });
    }
    const parsed = productFeaturedUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        formatProductValidationIssues(parsed.error.issues, 'Invalid featured status.'),
        { status: 400 }
      );
    }
    const updated = await updateProduct(id, parsed.data);
    if (!updated) return NextResponse.json({ error: 'Bridal product not found.' }, { status: 404 });
    return NextResponse.json({ product: updated });
  } catch (error) {
    return handleApiError(error, 'Failed to update Bridal featured status.');
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();

    const { id } = await context.params;
    const current = await getProductByIdOrSlug(id, true);
    if (!current || !hasBridalProductAssignment(current)) {
      return NextResponse.json({ error: 'Bridal product not found.' }, { status: 404 });
    }
    const deleted = await deleteProduct(id);
    if (!deleted) return NextResponse.json({ error: 'Bridal product not found.' }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error, 'Failed to delete Bridal product.');
  }
}

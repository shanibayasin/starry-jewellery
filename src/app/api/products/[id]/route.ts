import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, requireAdmin } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { productFeaturedUpdateSchema, productUpdateSchema } from '@/lib/validators';
import { formatProductValidationIssues } from '@/lib/productValidationErrors';
import { ProductImageUpdateValidationError } from '@/lib/productImageUpdateValidation';
import {
  deleteProduct,
  getProductByIdOrSlug,
  updateProduct,
} from '@/services/productService';
import {
  BRIDAL_JEWELLERY_TYPES,
  hasBridalProductAssignment,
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
    hasBridalProductAssignment(product) ||
    (product.weddingEvents?.length ?? 0) > 0 ||
    (product.bridalStyles?.length ?? 0) > 0 ||
    product.jewelleryTypes?.some((type) =>
      BRIDAL_JEWELLERY_TYPES.some((bridalType) => bridalType.slug === type)
    ) === true
  );
}

async function isBridalCategoryAssignment(categoryValue: string | undefined): Promise<boolean> {
  if (!categoryValue) return false;
  const category = mongoose.Types.ObjectId.isValid(categoryValue)
    ? await CategoryModel.findById(categoryValue).select('slug isBridalCategory').lean()
    : await CategoryModel.findOne({ slug: categoryValue }).select('slug isBridalCategory').lean();
  return category ? isBridalCategoryRecord(category) : false;
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const session = await getAuthSession(request);
    const product = await getProductByIdOrSlug(id, session?.role === 'admin');
    if (!product) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    return NextResponse.json(
      { product },
      {
        headers: {
          'Cache-Control':
            session?.role === 'admin'
              ? 'no-store, max-age=0'
              : 'public, s-maxage=30, stale-while-revalidate=120',
        },
      }
    );
  } catch (err) {
    return handleApiError(err, 'Failed to load product.');
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const { id } = await context.params;
    const body = await request.json();
    const parsed = productUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        formatProductValidationIssues(
          parsed.error.issues,
          'Invalid product update fields.'
        ),
        { status: 400 }
      );
    }

    const currentProduct = await getProductByIdOrSlug(id, true);
    if (
      !currentProduct ||
      hasBridalProductAssignment(currentProduct) ||
      (currentProduct.bridalStyles?.length ?? 0) > 0 ||
      (await isBridalCategoryAssignment(currentProduct.categoryId ?? currentProduct.category))
    ) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    const requestedEvents = parsed.data.weddingEvents;
    const currentEvents = currentProduct.weddingEvents ?? [];
    const eventsChanged =
      requestedEvents !== undefined &&
      [...requestedEvents].sort().join('|') !== [...currentEvents].sort().join('|');
    if (
      isBridalProductPayload({ ...parsed.data, weddingEvents: [] }) ||
      eventsChanged ||
      (await isBridalCategoryAssignment(parsed.data.category))
    ) {
      return NextResponse.json(
        { error: 'Manage Bridal products in Bridal Management.' },
        { status: 400 }
      );
    }

    const updated = await updateProduct(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    revalidateProductPages();
    return NextResponse.json({ product: updated });
  } catch (err) {
    if (err instanceof ProductImageUpdateValidationError) {
      return NextResponse.json(
        { error: err.message, fieldErrors: err.fieldErrors },
        { status: 400 }
      );
    }
    return handleApiError(err, 'Failed to update product.');
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const { id } = await context.params;
    const parsed = productFeaturedUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        formatProductValidationIssues(parsed.error.issues, 'Invalid featured status.'),
        { status: 400 }
      );
    }

    const currentProduct = await getProductByIdOrSlug(id, true);
    if (
      !currentProduct ||
      hasBridalProductAssignment(currentProduct) ||
      (await isBridalCategoryAssignment(currentProduct.categoryId ?? currentProduct.category))
    ) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    const updated = await updateProduct(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    revalidateProductPages();
    return NextResponse.json({ product: updated });
  } catch (err) {
    return handleApiError(err, 'Failed to update featured status.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const { id } = await context.params;
    const currentProduct = await getProductByIdOrSlug(id, true);
    if (
      !currentProduct ||
      hasBridalProductAssignment(currentProduct) ||
      (await isBridalCategoryAssignment(currentProduct.categoryId ?? currentProduct.category))
    ) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    revalidateProductPages();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, 'Failed to delete product.');
  }
}

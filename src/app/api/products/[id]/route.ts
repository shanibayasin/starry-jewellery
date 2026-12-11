import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, requireAdmin } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { productFeaturedUpdateSchema, productUpdateSchema } from '@/lib/validators';
import {
  deleteProduct,
  getProductByIdOrSlug,
  updateProduct,
} from '@/services/productService';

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
    return NextResponse.json({ product });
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
        { error: parsed.error.issues[0]?.message || 'Invalid product update fields.' },
        { status: 400 }
      );
    }

    const updated = await updateProduct(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    return NextResponse.json({ product: updated });
  } catch (err) {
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
        { error: parsed.error.issues[0]?.message || 'Invalid featured status.' },
        { status: 400 }
      );
    }

    const updated = await updateProduct(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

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
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, 'Failed to delete product.');
  }
}

import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { CategoryModel } from '@/models/Category';
import { isBridalCategoryRecord } from '@/lib/bridalCatalog';
import { categoryUpdateSchema } from '@/lib/validators';
import { deleteCategory, updateCategory } from '@/services/categoryService';

type RouteContext = { params: Promise<{ id: string }> };

function revalidateBridalCategories() {
  revalidatePath('/categories', 'page');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/api/categories');
  revalidatePath('/collections/bridal-atelier', 'page');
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
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Bridal category not found.' }, { status: 404 });
    }
    const existing = await CategoryModel.findOne({ _id: id })
      .select('slug isBridalCategory isJewelleryStyle')
      .lean();
    if (!existing || !isBridalCategoryRecord(existing)) {
      return NextResponse.json({ error: 'Bridal category not found.' }, { status: 404 });
    }
    const parsed = categoryUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid Bridal category update.' },
        { status: 400 }
      );
    }
    if (parsed.data.parentId) {
      return NextResponse.json(
        { error: 'Bridal categories must remain independent categories.' },
        { status: 400 }
      );
    }
    const category = await updateCategory(id, {
      ...parsed.data,
      audience: 'Women',
      isBridalCategory: true,
      isJewelleryStyle:
        parsed.data.isJewelleryStyle ?? (existing.isJewelleryStyle === true),
      parentId: null,
      showInMenu: false,
      showOnHomepage: false,
    });
    if (!category) return NextResponse.json({ error: 'Bridal category not found.' }, { status: 404 });
    revalidateBridalCategories();
    return NextResponse.json({ category });
  } catch (error) {
    return handleApiError(error, 'Failed to update Bridal category.');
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
    await connectDB();

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Bridal category not found.' }, { status: 404 });
    }
    const existing = await CategoryModel.findOne({ _id: id })
      .select('slug isBridalCategory isJewelleryStyle')
      .lean();
    if (!existing || !isBridalCategoryRecord(existing)) {
      return NextResponse.json({ error: 'Bridal category not found.' }, { status: 404 });
    }
    const deleted = await deleteCategory(id);
    if (!deleted) return NextResponse.json({ error: 'Bridal category not found.' }, { status: 404 });
    revalidateBridalCategories();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error, 'Failed to delete Bridal category.');
  }
}

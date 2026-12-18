import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { categoryUpdateSchema } from '@/lib/validators';
import { deleteCategory, updateCategory } from '@/services/categoryService';
import { CategoryModel } from '@/models/Category';
import { isBridalCategoryRecord, isBridalCategorySlug } from '@/lib/bridalCatalog';
import { slugify } from '@/lib/validators';

function revalidateCategoryPages() {
  revalidatePath('/', 'page');
  revalidatePath('/shop', 'page');
  revalidatePath('/categories', 'page');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/api/categories');
  revalidatePath('/api/menu');
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }
    await connectDB();

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Category not found.' }, { status: 404 });
    }
    const body = await request.json();
    const parsed = categoryUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid category update fields.' },
        { status: 400 }
      );
    }

    const existing = await CategoryModel.findOne({ _id: id }).select('slug isBridalCategory').lean();
    if (!existing || isBridalCategoryRecord(existing)) {
      return NextResponse.json({ error: 'Category not found.' }, { status: 404 });
    }
    if (
      parsed.data.isBridalCategory === true ||
      parsed.data.isJewelleryStyle === true ||
      (parsed.data.slug && isBridalCategorySlug(slugify(parsed.data.slug)))
    ) {
      return NextResponse.json(
        { error: 'Manage Bridal categories in Bridal Management.' },
        { status: 400 }
      );
    }

    const category = await updateCategory(id, parsed.data);
    if (!category) {
      return NextResponse.json({ error: 'Category not found.' }, { status: 404 });
    }

    revalidateCategoryPages();
    return NextResponse.json({ category });
  } catch (err) {
    return handleApiError(err, 'Failed to update category.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }
    await connectDB();

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Category not found.' }, { status: 404 });
    }
    const existing = await CategoryModel.findOne({ _id: id }).select('slug isBridalCategory').lean();
    if (!existing || isBridalCategoryRecord(existing)) {
      return NextResponse.json({ error: 'Category not found.' }, { status: 404 });
    }
    const deleted = await deleteCategory(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Category not found.' }, { status: 404 });
    }

    revalidateCategoryPages();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, 'Failed to delete category.');
  }
}

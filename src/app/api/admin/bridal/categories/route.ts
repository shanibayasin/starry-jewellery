import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { categoryInputSchema } from '@/lib/validators';
import { createCategory, listCategories } from '@/services/categoryService';

function revalidateBridalCategories() {
  revalidatePath('/categories', 'page');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/api/categories');
  revalidatePath('/collections/bridal-atelier', 'page');
}

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const result = await listCategories({ includeInactive: true, scope: 'bridal' });
    return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load Bridal categories.');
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

    const parsed = categoryInputSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid Bridal category.' },
        { status: 400 }
      );
    }
    if (parsed.data.parentId) {
      return NextResponse.json(
        { error: 'Bridal categories must be created as independent categories.' },
        { status: 400 }
      );
    }
    const category = await createCategory({
      ...parsed.data,
      audience: 'Women',
      isBridalCategory: true,
      isJewelleryStyle: parsed.data.isJewelleryStyle === true,
      parentId: null,
      showInMenu: false,
      showOnHomepage: false,
    });
    revalidateBridalCategories();
    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'Failed to create Bridal category.');
  }
}

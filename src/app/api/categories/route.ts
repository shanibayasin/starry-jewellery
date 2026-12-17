import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { categoryInputSchema } from '@/lib/validators';
import { createCategory, listCategories } from '@/services/categoryService';

function revalidateCategoryPages() {
  revalidatePath('/', 'page');
  revalidatePath('/shop', 'page');
  revalidatePath('/categories', 'page');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/api/categories');
  revalidatePath('/api/menu');
}

export async function GET(request: NextRequest) {
  try {
    const includeInactiveRequested =
      request.nextUrl.searchParams.get('includeInactive') === 'true';
    if (includeInactiveRequested) {
      const auth = await requireAdmin(request);
      if ('response' in auth) return auth.response;
    }

    const result = await listCategories({ includeInactive: includeInactiveRequested });
    return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    return handleApiError(err, 'Failed to load categories.');
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const body = await request.json();
    const parsed = categoryInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid category data.' },
        { status: 400 }
      );
    }

    const category = await createCategory(parsed.data);
    revalidateCategoryPages();
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    return handleApiError(err, 'Failed to create category.');
  }
}

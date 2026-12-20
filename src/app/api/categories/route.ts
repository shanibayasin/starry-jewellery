import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { categoryInputSchema } from '@/lib/validators';
import { createCategory, listCategories } from '@/services/categoryService';
import { isBridalCategorySlug } from '@/lib/bridalCatalog';
import { slugify } from '@/lib/validators';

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
    const requestedScope = request.nextUrl.searchParams.get('scope');
    const scope =
      requestedScope === 'bridal' || requestedScope === 'all'
        ? requestedScope
        : 'general';
    if (requestedScope && !['general', 'bridal', 'all'].includes(requestedScope)) {
      return NextResponse.json({ error: 'Invalid category scope.' }, { status: 400 });
    }
    if (includeInactiveRequested || scope !== 'general') {
      const auth = await requireAdmin(request);
      if ('response' in auth) return auth.response;
    }

    const result = await listCategories({ includeInactive: includeInactiveRequested, scope });
    return NextResponse.json(result, {
      headers: {
        'Cache-Control':
          includeInactiveRequested || scope !== 'general'
            ? 'no-store, max-age=0'
            : 'public, s-maxage=30, stale-while-revalidate=120',
      },
    });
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

    if (
      parsed.data.isBridalCategory ||
      parsed.data.isJewelleryStyle ||
      isBridalCategorySlug(slugify(parsed.data.slug ?? parsed.data.name))
    ) {
      return NextResponse.json(
        { error: 'Manage Bridal categories in Bridal Management.' },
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

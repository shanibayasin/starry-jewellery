import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, requireAdmin } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { categoryInputSchema } from '@/lib/validators';
import { createCategory, listCategories } from '@/services/categoryService';

export async function GET(request: NextRequest) {
  try {
    const includeInactiveRequested =
      request.nextUrl.searchParams.get('includeInactive') === 'true';
    let includeInactive = false;
    if (includeInactiveRequested) {
      const session = await getAuthSession(request);
      includeInactive = session?.role === 'admin';
    }

    const result = await listCategories({ includeInactive });
    return NextResponse.json(result);
  } catch (err) {
    return handleApiError(err, 'Failed to load categories.');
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
    const parsed = categoryInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid category data.' },
        { status: 400 }
      );
    }

    const category = await createCategory(parsed.data);
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    return handleApiError(err, 'Failed to create category.');
  }
}

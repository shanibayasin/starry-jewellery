import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { isMongoConfigured, DatabaseNotConfiguredError } from '@/lib/db';
import { saveHomepageCategorySettings } from '@/services/homepageCategorySettingsService';
import { migrateFeaturedCategoryIds } from '@/lib/categorySelection';
import type { HomepageCategorySettings } from '@/types/admin';

const updateSchema = z.object({
  showCategories: z.boolean(),
  categoriesEyebrow: z.string().trim().max(120),
  categoriesTitle: z.string().trim().max(150),
  featuredCategoryIds: z
    .array(z.string().trim().min(1).max(100))
    .max(100)
    .transform(migrateFeaturedCategoryIds),
});

export async function PUT(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();

    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid homepage category settings.' },
        { status: 400 }
      );
    }

    const settings: HomepageCategorySettings = await saveHomepageCategorySettings(parsed.data);
    return NextResponse.json({ settings });
  } catch (error) {
    return handleApiError(error, 'Failed to save homepage category settings.');
  }
}

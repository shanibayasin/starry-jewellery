import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { getAdminMenuData, updateMenuSettings } from '@/services/menuService';

const settingsSchema = z
  .object({
    isEnabled: z.boolean().optional(),
    showCategories: z.boolean().optional(),
    showQuickLinks: z.boolean().optional(),
    showFooterLinks: z.boolean().optional(),
    showSearch: z.boolean().optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, 'At least one setting is required.');

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const menu = await getAdminMenuData();
    return NextResponse.json(menu, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load menu management data.');
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = settingsSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid menu settings.' },
        { status: 400 }
      );
    }
    const settings = await updateMenuSettings(parsed.data);
    return NextResponse.json({ settings });
  } catch (error) {
    return handleApiError(error, 'Failed to save menu settings.');
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import {
  createShaadiSeasonCard,
  getShaadiSeasonAdminData,
  updateShaadiSeasonSettings,
} from '@/services/shaadiSeasonService';
import { isSafeImageUrl } from '@/lib/validators';

const settingsSchema = z.object({
  isEnabled: z.boolean().optional(),
  title: z.string().trim().min(1).max(120).optional(),
  description: z.string().trim().max(600).optional(),
});

const cardSchema = z.object({
  title: z.string().trim().min(1).max(100),
  subtitle: z.string().trim().max(180).default(''),
  image: z.string().trim().min(1).refine(isSafeImageUrl, 'Enter a valid image URL.'),
  cardType: z.enum(['image', 'cta']).default('image'),
  buttonLabel: z.string().trim().min(1).max(32).default('BRIDAL SETS'),
  href: z
    .string()
    .trim()
    .min(1)
    .max(2048)
    .refine((value) => value.startsWith('/') && !value.startsWith('//') && !value.includes('\\'), {
      message: 'Destination must be a safe, same-site path.',
    }),
  sortOrder: z.number().int().min(0).max(999999).optional(),
  isActive: z.boolean().default(true),
});

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const section = await getShaadiSeasonAdminData();
    return NextResponse.json(section, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load Shaadi Season settings.');
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = settingsSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid section settings.' },
        { status: 400 }
      );
    }
    if (Object.keys(parsed.data).length === 0) {
      return NextResponse.json({ error: 'At least one setting is required.' }, { status: 400 });
    }
    const settings = await updateShaadiSeasonSettings(parsed.data);
    return NextResponse.json({ settings });
  } catch (error) {
    return handleApiError(error, 'Failed to save Shaadi Season settings.');
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = cardSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid wedding function card.' },
        { status: 400 }
      );
    }
    const card = await createShaadiSeasonCard(parsed.data);
    return NextResponse.json({ card }, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'Failed to create wedding function card.');
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { isSafeImageUrl } from '@/lib/validators';
import {
  deleteShaadiSeasonCard,
  updateShaadiSeasonCard,
} from '@/services/shaadiSeasonService';

const cardUpdateSchema = z.object({
  title: z.string().trim().min(1).max(100).optional(),
  subtitle: z.string().trim().max(180).optional(),
  image: z.string().trim().min(1).refine(isSafeImageUrl, 'Enter a valid image URL.').optional(),
  cardType: z.enum(['image', 'cta']).optional(),
  buttonLabel: z.string().trim().min(1).max(32).optional(),
  href: z
    .string()
    .trim()
    .min(1)
    .max(2048)
    .refine((value) => value.startsWith('/') && !value.startsWith('//') && !value.includes('\\'), {
      message: 'Destination must be a safe, same-site path.',
    })
    .optional(),
  sortOrder: z.number().int().min(0).max(999999).optional(),
  isActive: z.boolean().optional(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = cardUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid wedding function card.' },
        { status: 400 }
      );
    }
    if (Object.keys(parsed.data).length === 0) {
      return NextResponse.json({ error: 'At least one card field is required.' }, { status: 400 });
    }
    const { id } = await context.params;
    const card = await updateShaadiSeasonCard(id, parsed.data);
    if (!card) return NextResponse.json({ error: 'Wedding function card not found.' }, { status: 404 });
    return NextResponse.json({ card });
  } catch (error) {
    return handleApiError(error, 'Failed to update wedding function card.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const { id } = await context.params;
    const deleted = await deleteShaadiSeasonCard(id);
    if (!deleted) return NextResponse.json({ error: 'Wedding function card not found.' }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error, 'Failed to delete wedding function card.');
  }
}

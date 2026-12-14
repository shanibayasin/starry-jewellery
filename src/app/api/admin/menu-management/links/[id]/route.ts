import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { deleteMenuLink, updateMenuLink } from '@/services/menuService';

const sameSitePathSchema = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .refine(
    (value) => value.startsWith('/') && !value.startsWith('//') && !value.includes('\\'),
    'Destination must be a safe, same-site path.'
  );

const updateSchema = z
  .object({
    label: z.string().trim().min(1).max(80).optional(),
    href: sameSitePathSchema.optional(),
    groupLabel: z.string().trim().min(1).max(60).optional(),
    sortOrder: z.coerce.number().int().min(0).max(999999).optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, 'At least one link field is required.');

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid menu link update.' },
        { status: 400 }
      );
    }
    const { id } = await context.params;
    const link = await updateMenuLink(id, parsed.data);
    if (!link) return NextResponse.json({ error: 'Menu link not found.' }, { status: 404 });
    return NextResponse.json({ link });
  } catch (error) {
    return handleApiError(error, 'Failed to update menu link.');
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
    const deleted = await deleteMenuLink(id);
    if (!deleted) return NextResponse.json({ error: 'Menu link not found.' }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error, 'Failed to delete menu link.');
  }
}

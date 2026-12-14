import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { createMenuLink } from '@/services/menuService';

const sameSitePathSchema = z
  .string()
  .trim()
  .min(1, 'Link destination is required.')
  .max(2048)
  .refine(
    (value) => value.startsWith('/') && !value.startsWith('//') && !value.includes('\\'),
    'Destination must be a safe, same-site path.'
  );

const linkSchema = z
  .object({
    kind: z.enum(['quick', 'footer']),
    label: z.string().trim().min(1, 'Link label is required.').max(80),
    href: sameSitePathSchema,
    groupLabel: z.string().trim().max(60).optional().default(''),
    sortOrder: z.coerce.number().int().min(0).max(999999).optional(),
    isActive: z.boolean().optional().default(true),
  })
  .strict()
  .refine(
    (link) => link.kind !== 'footer' || link.groupLabel.trim().length > 0,
    'Footer links must belong to a group.'
  );

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = linkSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid menu link.' },
        { status: 400 }
      );
    }
    const link = await createMenuLink(parsed.data);
    return NextResponse.json({ link }, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'Failed to create menu link.');
  }
}

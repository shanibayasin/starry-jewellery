import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { isMongoConfigured, DatabaseNotConfiguredError } from '@/lib/db';
import { isSafeImageUrl } from '@/lib/validators';
import { getHomepagePromoBanners, saveHomepagePromoBanners } from '@/services/homepagePromoBannerService';

const promoBannerSchema = z.object({
  id: z.string().trim().min(1).max(100),
  title: z.string().trim().max(120),
  subtitle: z.string().trim().max(180),
  ctaLabel: z.string().trim().max(60),
  ctaLink: z.string().trim().max(500),
  image: z.string().trim().min(1).max(2048).refine(isSafeImageUrl),
  imagePublicId: z.string().trim().max(255).optional(),
  active: z.boolean(),
});

const updateSchema = z.object({ promoBanners: z.array(promoBannerSchema).max(20) });

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();
    const promoBanners = await getHomepagePromoBanners();
    return NextResponse.json({ promoBanners }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load homepage banners.');
  }
}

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
        { error: parsed.error.issues[0]?.message || 'Invalid homepage banner data.' },
        { status: 400 }
      );
    }
    const promoBanners = await saveHomepagePromoBanners(parsed.data.promoBanners);
    return NextResponse.json({ promoBanners });
  } catch (error) {
    return handleApiError(error, 'Failed to save homepage banners.');
  }
}

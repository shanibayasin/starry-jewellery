import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { saleCampaignSchema } from '@/lib/saleCampaignValidation';
import {
  createSaleCampaign,
  listSaleCampaigns,
} from '@/services/saleCampaignService';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    return NextResponse.json(
      { campaigns: await listSaleCampaigns() },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return handleApiError(error, 'Failed to load sale campaigns.');
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = saleCampaignSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid sale campaign.' },
        { status: 400 }
      );
    }
    const campaign = await createSaleCampaign(parsed.data);
    return NextResponse.json({ campaign }, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'Failed to create sale campaign.');
  }
}

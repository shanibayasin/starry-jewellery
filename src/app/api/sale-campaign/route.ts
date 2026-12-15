import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getCurrentSaleCampaign } from '@/services/saleCampaignService';

export async function GET() {
  try {
    const campaign = await getCurrentSaleCampaign();
    return NextResponse.json(campaign, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load the current sale campaign.');
  }
}

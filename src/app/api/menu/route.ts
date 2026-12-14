import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getPublicMenuData } from '@/services/menuService';

export async function GET() {
  try {
    const menu = await getPublicMenuData();
    return NextResponse.json(menu, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load menu data.');
  }
}

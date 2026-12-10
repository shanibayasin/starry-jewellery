import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { verifySameOriginRequest } from '@/lib/auth';
import { couponValidateSchema } from '@/lib/validators';
import { validateCouponForSubtotal } from '@/services/orderService';

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }

    const body = await request.json();
    const parsed = couponValidateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Enter a valid coupon code.' },
        { status: 400 }
      );
    }

    const result = await validateCouponForSubtotal(parsed.data.code, parsed.data.subtotal);
    if (!result.valid) {
      return NextResponse.json({ valid: false, error: result.message }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (err) {
    return handleApiError(err, 'Failed to validate coupon.');
  }
}

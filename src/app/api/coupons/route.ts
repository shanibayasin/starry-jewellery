import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { couponInputSchema } from '@/lib/validators';
import { CouponModel } from '@/models/Coupon';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    await connectDB();
    const docs = await CouponModel.find().sort({ createdAt: -1 }).lean();

    const coupons = docs.map((d) => ({
      id: String(d._id),
      code: d.code,
      description: d.description,
      discountType: d.discountType,
      discountValue: d.discountValue,
      minOrderAmount: d.minOrderAmount,
      maxUses: d.maxUses,
      usedCount: d.usedCount,
      expiresAt: d.expiresAt ? new Date(d.expiresAt).toISOString() : null,
      isActive: d.isActive,
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : undefined,
    }));

    return NextResponse.json({ coupons });
  } catch (err) {
    return handleApiError(err, 'Failed to fetch coupons.');
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const body = await request.json();
    const parsed = couponInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid coupon data.' },
        { status: 400 }
      );
    }

    await connectDB();
    const coupon = await CouponModel.create({
      code: parsed.data.code,
      description: parsed.data.description,
      discountType: parsed.data.discountType,
      discountValue: parsed.data.discountValue,
      minOrderAmount: parsed.data.minOrderAmount,
      maxUses: parsed.data.maxUses,
      expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
      isActive: parsed.data.isActive,
    });

    return NextResponse.json(
      {
        coupon: {
          id: String(coupon._id),
          code: coupon.code,
          description: coupon.description,
          discountType: coupon.discountType,
          discountValue: coupon.discountValue,
          minOrderAmount: coupon.minOrderAmount,
          maxUses: coupon.maxUses,
          usedCount: coupon.usedCount,
          expiresAt: coupon.expiresAt ? coupon.expiresAt.toISOString() : null,
          isActive: coupon.isActive,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return handleApiError(err, 'Failed to create coupon.');
  }
}

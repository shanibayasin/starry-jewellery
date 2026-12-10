import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { couponUpdateSchema } from '@/lib/validators';
import { CouponModel } from '@/models/Coupon';

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid coupon ID.' }, { status: 400 });
    }

    const body = await request.json();
    const parsed = couponUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid coupon update payload.' }, { status: 400 });
    }

    await connectDB();
    const updates: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.expiresAt !== undefined) {
      updates.expiresAt = parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null;
    }

    const updated = await CouponModel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: 'Coupon not found.' }, { status: 404 });
    }

    return NextResponse.json({
      coupon: {
        id: String(updated._id),
        code: updated.code,
        description: updated.description,
        discountType: updated.discountType,
        discountValue: updated.discountValue,
        minOrderAmount: updated.minOrderAmount,
        maxUses: updated.maxUses,
        usedCount: updated.usedCount,
        expiresAt: updated.expiresAt ? new Date(updated.expiresAt).toISOString() : null,
        isActive: updated.isActive,
      },
    });
  } catch (err) {
    return handleApiError(err, 'Failed to update coupon.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid coupon ID.' }, { status: 400 });
    }

    await connectDB();
    const deleted = await CouponModel.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Coupon not found.' }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, 'Failed to delete coupon.');
  }
}

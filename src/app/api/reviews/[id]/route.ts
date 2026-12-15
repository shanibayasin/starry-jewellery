import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { reviewUpdateSchema } from '@/lib/validators';
import { ProductModel } from '@/models/Product';
import { ReviewModel } from '@/models/Review';

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid review ID.' }, { status: 400 });
    }

    const body = await request.json();
    const parsed = reviewUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid moderation value.' }, { status: 400 });
    }

    await connectDB();
    const updated = await ReviewModel.findByIdAndUpdate(
      id,
      {
        isApproved: parsed.data.isApproved,
        isRejected: parsed.data.isRejected,
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }

    const stats = await ReviewModel.aggregate<{ avgRating: number; count: number }>([
      { $match: { product: updated.product, isApproved: true } },
      { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);

    await ProductModel.findByIdAndUpdate(updated.product, {
      rating: stats[0] ? Number(stats[0].avgRating.toFixed(1)) : 5.0,
      reviewCount: stats[0] ? stats[0].count : 0,
    });

    return NextResponse.json({ ok: true, isApproved: updated.isApproved });
  } catch (err) {
    return handleApiError(err, 'Failed to moderate review.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid review ID.' }, { status: 400 });
    }

    await connectDB();
    const deleted = await ReviewModel.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }

    const stats = await ReviewModel.aggregate<{ avgRating: number; count: number }>([
      { $match: { product: deleted.product, isApproved: true } },
      { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);

    await ProductModel.findByIdAndUpdate(deleted.product, {
      rating: stats[0] ? Number(stats[0].avgRating.toFixed(1)) : 5.0,
      reviewCount: stats[0] ? stats[0].count : 0,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, 'Failed to delete review.');
  }
}

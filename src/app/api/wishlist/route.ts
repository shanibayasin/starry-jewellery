import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAuth } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { ProductModel } from '@/models/Product';
import { WishlistModel } from '@/models/Wishlist';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAuth(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    await connectDB();
    const wishlist = await WishlistModel.findOne({ user: auth.session.userId }).lean();
    const productIds = wishlist ? wishlist.products.map(String) : [];

    return NextResponse.json({ productIds });
  } catch (err) {
    return handleApiError(err, 'Failed to load wishlist.');
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAuth(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const body = (await request.json()) as { productId?: string };
    const rawId = String(body.productId || '').trim();
    if (!rawId) {
      return NextResponse.json({ error: 'Product ID is required.' }, { status: 400 });
    }

    await connectDB();

    let resolvedId = rawId;
    if (!mongoose.Types.ObjectId.isValid(rawId)) {
      const prod = await ProductModel.findOne({ slug: rawId }).select('_id').lean();
      if (!prod) {
        return NextResponse.json({ error: 'Product not found in database.' }, { status: 404 });
      }
      resolvedId = String(prod._id);
    }

    let doc = await WishlistModel.findOne({ user: auth.session.userId });
    if (!doc) {
      doc = await WishlistModel.create({
        user: auth.session.userId,
        products: [resolvedId],
      });
    } else {
      const existingIdx = doc.products.findIndex((p) => String(p) === resolvedId);
      if (existingIdx > -1) {
        doc.products.splice(existingIdx, 1);
      } else {
        doc.products.push(new mongoose.Types.ObjectId(resolvedId));
      }
      await doc.save();
    }

    return NextResponse.json({
      productIds: doc.products.map(String),
    });
  } catch (err) {
    return handleApiError(err, 'Failed to update wishlist.');
  }
}

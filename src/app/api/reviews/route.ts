import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { CUSTOMER_REVIEWS } from '@/data/catalog';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import {
  getActiveWomensJewelryCategorySlugs,
  isStorefrontJewelryProduct,
  STOREFRONT_JEWELRY_GENDERS,
} from '@/lib/catalogRules';
import { reviewCreateSchema } from '@/lib/validators';
import { CategoryModel } from '@/models/Category';
import { ProductModel } from '@/models/Product';
import { ReviewModel } from '@/models/Review';

export async function GET(request: NextRequest) {
  try {
    const productId = request.nextUrl.searchParams.get('productId');
    const includeUnapproved =
      request.nextUrl.searchParams.get('includeUnapproved') === 'true';
    const session = await getAuthSession(request);
    const canViewAll = includeUnapproved && session?.role === 'admin';

    if (!isMongoConfigured()) {
      return NextResponse.json({ reviews: CUSTOMER_REVIEWS, source: 'static' });
    }

    await connectDB();
    const total = await ReviewModel.estimatedDocumentCount();
    if (total === 0 && !includeUnapproved && !productId) {
      return NextResponse.json({ reviews: CUSTOMER_REVIEWS, source: 'static' });
    }

    const filter: Record<string, unknown> = {};
    if (productId) {
      let product = null;
      if (mongoose.Types.ObjectId.isValid(productId)) {
        product = await ProductModel.findById(productId).lean();
      } else {
        product = await ProductModel.findOne({ slug: productId }).lean();
      }
      if (!product) {
        return NextResponse.json({ reviews: [], source: 'mongodb' });
      }
      if (
        !canViewAll &&
        (product.isActive !== true ||
          !isStorefrontJewelryProduct(
            product.gender,
            product.categorySlug,
            new Set([product.categorySlug])
          ) ||
          !(await CategoryModel.exists({
            slug: product.categorySlug,
            isActive: true,
            audience: 'Women',
          })))
      ) {
        return NextResponse.json({ reviews: [], source: 'mongodb' });
      }
      filter.product = product._id;
    } else if (!canViewAll) {
      const activeCategorySlugs = await getActiveWomensJewelryCategorySlugs(CategoryModel);
      const productIds = await ProductModel.distinct('_id', {
        isActive: true,
        gender: { $in: [...STOREFRONT_JEWELRY_GENDERS] },
        categorySlug: { $in: activeCategorySlugs },
      });
      filter.product = { $in: productIds };
    }

    if (!canViewAll) {
      filter.isApproved = true;
    }

    const docs = await ReviewModel.find(filter).sort({ createdAt: -1 }).lean();
    const reviews = docs.map((d) => ({
      id: String(d._id),
      productId: String(d.product),
      customerName: d.customerName,
      city: d.city,
      purchasedItem: d.productName,
      rating: d.rating,
      quote: d.comment,
      date: new Date(d.createdAt).toLocaleDateString('en-PK', {
        year: 'numeric',
        month: 'long',
      }),
      isApproved: d.isApproved,
    }));

    return NextResponse.json({ reviews, source: 'mongodb' });
  } catch (err) {
    return handleApiError(err, 'Failed to load reviews.');
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const body = await request.json();
    const parsed = reviewCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid review submission.' },
        { status: 400 }
      );
    }

    await connectDB();

    const productDoc = mongoose.Types.ObjectId.isValid(parsed.data.productId)
      ? await ProductModel.findById(parsed.data.productId)
      : await ProductModel.findOne({ slug: parsed.data.productId });

    if (
      !productDoc ||
      productDoc.isActive !== true ||
      !isStorefrontJewelryProduct(
        productDoc.gender,
        productDoc.categorySlug,
        new Set([productDoc.categorySlug])
      ) ||
      !(await CategoryModel.exists({
        slug: productDoc.categorySlug,
        isActive: true,
        audience: 'Women',
      }))
    ) {
      return NextResponse.json(
        { error: 'This jewelry piece is not currently available for reviews.' },
        { status: 404 }
      );
    }

    const session = await getAuthSession(request);
    const review = await ReviewModel.create({
      product: productDoc._id,
      productName: productDoc.name,
      user: session?.userId && mongoose.Types.ObjectId.isValid(session.userId) ? session.userId : null,
      customerName: parsed.data.customerName,
      city: parsed.data.city,
      rating: parsed.data.rating,
      comment: parsed.data.comment,
      isApproved: true,
    });

    // Update product rating aggregate
    const stats = await ReviewModel.aggregate<{ avgRating: number; count: number }>([
      { $match: { product: productDoc._id, isApproved: true } },
      { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);

    if (stats[0]) {
      await ProductModel.findByIdAndUpdate(productDoc._id, {
        rating: Number(stats[0].avgRating.toFixed(1)),
        reviewCount: stats[0].count,
      });
    }

    return NextResponse.json(
      {
        review: {
          id: String(review._id),
          productId: String(review.product),
          customerName: review.customerName,
          city: review.city,
          purchasedItem: review.productName,
          rating: review.rating,
          quote: review.comment,
          date: new Date(review.createdAt).toLocaleDateString('en-PK', {
            year: 'numeric',
            month: 'long',
          }),
          isApproved: review.isApproved,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return handleApiError(err, 'Failed to submit review.');
  }
}

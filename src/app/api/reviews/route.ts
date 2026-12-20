import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import {
  getActiveStorefrontJewelryCategorySlugs,
  isCategoryAudienceCompatible,
  isStorefrontJewelryProduct,
} from '@/lib/catalogRules';
import { isDisplayableReviewComment } from '@/lib/reviews';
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
      throw new DatabaseNotConfiguredError();
    }

    await connectDB();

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
          !(await CategoryModel.findOne({
            slug: product.categorySlug,
            isActive: true,
          })
            .select('audience')
            .lean()
            .then((category) =>
              category && isCategoryAudienceCompatible(product.gender, category.audience)
            )))
      ) {
        return NextResponse.json({ reviews: [], source: 'mongodb' });
      }
      filter.product = product._id;
    } else if (!canViewAll) {
      const [womenCategorySlugs, menCategorySlugs] = await Promise.all([
        getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Women']),
        getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Men']),
      ]);
      const productIds = await ProductModel.distinct('_id', {
        isActive: true,
        $or: [
          { gender: { $in: ['Women', 'Girls'] }, categorySlug: { $in: womenCategorySlugs } },
          { gender: 'Men', categorySlug: { $in: menCategorySlugs } },
          {
            gender: 'Unisex',
            categorySlug: { $in: [...womenCategorySlugs, ...menCategorySlugs] },
          },
        ],
      });
      filter.product = { $in: productIds };
    }

    if (!canViewAll) {
      filter.isApproved = true;
    }

    const docs = (await ReviewModel.find(filter).sort({ createdAt: -1 }).lean()).filter(
      (review) => canViewAll || isDisplayableReviewComment(review.comment)
    );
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

    return NextResponse.json(
      { reviews, source: 'mongodb' },
      {
        headers: {
          'Cache-Control': canViewAll
            ? 'no-store, max-age=0'
            : 'public, s-maxage=30, stale-while-revalidate=120',
        },
      }
    );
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
      !(await CategoryModel.findOne({
        slug: productDoc.categorySlug,
        isActive: true,
      })
        .select('audience')
        .lean()
        .then((category) =>
          category && isCategoryAudienceCompatible(productDoc.gender, category.audience)
        ))
    ) {
      return NextResponse.json(
        { error: 'This jewellery piece is not currently available for reviews.' },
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
      isApproved: false,
      isRejected: false,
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

import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { ProductModel } from '@/models/Product';
import { ReviewModel } from '@/models/Review';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    await connectDB();
    const docs = await ReviewModel.find({}).sort({ createdAt: -1 }).lean();
    const productIds = [...new Set(docs.map((review) => String(review.product)))];
    const products = await ProductModel.find({ _id: { $in: productIds } })
      .select('_id images')
      .lean();
    const productImages = new Map(
      products.map((product) => [
        String(product._id),
        Array.isArray(product.images) ? product.images[0] ?? '' : '',
      ])
    );

    return NextResponse.json({
      reviews: docs.map((review) => ({
        id: String(review._id),
        productId: String(review.product),
        productName: review.productName,
        productImage: productImages.get(String(review.product)) ?? '',
        customerName: review.customerName,
        city: review.city,
        rating: review.rating,
        comment: review.comment,
        date: new Date(review.createdAt).toLocaleDateString('en-PK', {
          year: 'numeric',
          month: 'long',
        }),
        status: review.isApproved
          ? 'Approved'
          : review.isRejected
            ? 'Rejected'
            : 'Pending',
      })),
    });
  } catch (error) {
    return handleApiError(error, 'Failed to load reviews.');
  }
}

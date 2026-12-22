import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { CategoryModel } from '@/models/Category';
import { CouponModel } from '@/models/Coupon';
import { OrderModel } from '@/models/Order';
import { ProductModel } from '@/models/Product';
import { ReviewModel } from '@/models/Review';
import { UserModel } from '@/models/User';
import { mapOrderDoc } from '@/services/orderService';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const connection = await connectDB();

    const [
      totalProducts,
      activeProducts,
      lowStockProducts,
      totalCategories,
      totalCustomers,
      legacyCustomers,
      totalOrders,
      pendingOrders,
      totalReviews,
      activeCoupons,
      revenueAgg,
      recentOrderDocs,
    ] = await Promise.all([
      ProductModel.countDocuments(),
      ProductModel.countDocuments({ isActive: true }),
      ProductModel.countDocuments({ stock: { $lte: 2 } }),
      CategoryModel.countDocuments(),
      UserModel.countDocuments({ role: 'customer' }),
      connection.connection.collection('customers').countDocuments({}),
      OrderModel.countDocuments(),
      OrderModel.collection.countDocuments({
        $expr: {
          $eq: [
            {
              $toLower: {
                $convert: { input: '$status', to: 'string', onError: '', onNull: '' },
              },
            },
            'pending',
          ],
        },
      }),
      ReviewModel.countDocuments(),
      CouponModel.countDocuments({ isActive: true }),
      OrderModel.collection
        .aggregate<{ totalRevenue: number }>([
          {
            $project: {
              statusLower: {
                $toLower: {
                  $convert: { input: '$status', to: 'string', onError: '', onNull: '' },
                },
              },
              amount: {
                $convert: {
                  input: { $ifNull: ['$total', '$totalAmount'] },
                  to: 'double',
                  onError: 0,
                  onNull: 0,
                },
              },
            },
          },
          { $match: { statusLower: { $ne: 'cancelled' } } },
          { $group: { _id: null, totalRevenue: { $sum: '$amount' } } },
        ])
        .toArray(),
      OrderModel.collection.find({}).sort({ createdAt: -1 }).limit(6).toArray(),
    ]);

    return NextResponse.json({
      stats: {
        totalProducts,
        activeProducts,
        lowStockProducts,
        totalCategories,
        totalCustomers: totalCustomers + legacyCustomers,
        totalOrders,
        pendingOrders,
        totalReviews,
        activeCoupons,
        totalRevenuePkr: revenueAgg[0]?.totalRevenue ?? 0,
      },
      recentOrders: recentOrderDocs.map((o) => mapOrderDoc(o)),
    });
  } catch (err) {
    return handleApiError(err, 'Failed to load admin overview.');
  }
}

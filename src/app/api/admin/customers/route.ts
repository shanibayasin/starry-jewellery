import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { OrderModel } from '@/models/Order';
import { UserModel } from '@/models/User';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    await connectDB();

    const [users, orderStats] = await Promise.all([
      UserModel.find().select('-passwordHash').sort({ createdAt: -1 }).lean(),
      OrderModel.aggregate<{
        _id: string;
        orderCount: number;
        totalSpent: number;
      }>([
        { $match: { status: { $ne: 'cancelled' } } },
        {
          $group: {
            _id: '$email',
            orderCount: { $sum: 1 },
            totalSpent: { $sum: '$total' },
          },
        },
      ]),
    ]);

    const statsMap = new Map(orderStats.map((s) => [s._id, s]));

    const customers = users.map((u) => {
      const stats = statsMap.get(u.email);
      return {
        id: String(u._id),
        name: u.name,
        email: u.email,
        role: u.role,
        city: u.city,
        phone: u.phone,
        isActive: u.isActive,
        orderCount: stats?.orderCount ?? 0,
        totalSpentPkr: stats?.totalSpent ?? 0,
        createdAt: u.createdAt ? new Date(u.createdAt).toISOString() : undefined,
      };
    });

    return NextResponse.json({ customers });
  } catch (err) {
    return handleApiError(err, 'Failed to fetch customers.');
  }
}

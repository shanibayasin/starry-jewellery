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

    const connection = await connectDB();

    const [users, legacyCustomers, orders] = await Promise.all([
      UserModel.find({ role: 'customer' }).select('-passwordHash').sort({ createdAt: -1 }).lean(),
      connection.connection
        .collection('customers')
        .find({}, { projection: { passwordHash: 0 } })
        .toArray(),
      OrderModel.collection.find({}, {
        projection: { email: 1, total: 1, totalAmount: 1, status: 1 },
      }).toArray(),
    ]);

    const customerRecords = [
      ...users.map((user) => ({
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
        phone: user.phone,
        address: user.address,
        isActive: user.isActive,
        createdAt: user.createdAt ? new Date(user.createdAt) : undefined,
      })),
      ...legacyCustomers.map((customer) => ({
        id: String(customer._id),
        name: String(customer.name ?? ''),
        email: String(customer.email ?? ''),
        role: 'customer',
        city: '',
        phone: '',
        address: '',
        isActive: true,
        createdAt:
          customer.createdAt instanceof Date
            ? customer.createdAt
            : typeof customer.createdAt === 'string'
              ? new Date(customer.createdAt)
              : undefined,
      })),
    ];
    const emailRecordCounts = new Map<string, number>();
    for (const customer of customerRecords) {
      const email = customer.email.toLowerCase().trim();
      if (!email) continue;
      emailRecordCounts.set(email, (emailRecordCounts.get(email) ?? 0) + 1);
    }

    const statsMap = new Map<string, { orderCount: number; totalSpent: number }>();
    for (const order of orders) {
      if (
        typeof order.email !== 'string' ||
        String(order.status ?? '').toLowerCase() === 'cancelled'
      ) {
        continue;
      }
      const email = order.email.toLowerCase().trim();
      if (!email) continue;
      const stats = statsMap.get(email) ?? { orderCount: 0, totalSpent: 0 };
      const total = Number(order.total ?? order.totalAmount ?? 0);
      stats.orderCount += 1;
      stats.totalSpent += Number.isFinite(total) ? total : 0;
      statsMap.set(email, stats);
    }

    const customers = customerRecords.map((customer) => {
      const email = customer.email.toLowerCase().trim();
      const stats =
        emailRecordCounts.get(email) === 1 ? statsMap.get(email) : undefined;
      return {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        role: customer.role,
        city: customer.city,
        phone: customer.phone,
        isActive: customer.isActive,
        orderCount: stats?.orderCount ?? 0,
        totalSpentPkr: stats?.totalSpent ?? 0,
        ordersLinkedByEmail: Boolean(email && emailRecordCounts.get(email) === 1),
        createdAt: customer.createdAt
          ? new Date(customer.createdAt).toISOString()
          : undefined,
      };
    });

    return NextResponse.json({ customers });
  } catch (err) {
    return handleApiError(err, 'Failed to fetch customers.');
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getAuthSession, requireAuth, verifySameOriginRequest } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { orderCreateSchema } from '@/lib/validators';
import { createOrderFromInput, listOrders } from '@/services/orderService';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAuth(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const status = request.nextUrl.searchParams.get('status') ?? 'all';
    let orderEmail = auth.session.email;
    if (auth.session.role !== 'admin' && orderEmail) {
      const connection = await connectDB();
      const escapedEmail = orderEmail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matchingLegacyCustomers = await connection.connection
        .collection('customers')
        .countDocuments({
          email: { $regex: `^${escapedEmail}$`, $options: 'i' },
        });
      if (matchingLegacyCustomers > 0) orderEmail = '';
    }
    const orders =
      auth.session.role === 'admin'
        ? await listOrders({ status })
        : await listOrders({
            userId: auth.session.userId,
            email: orderEmail,
            status,
          });

    return NextResponse.json({ orders });
  } catch (err) {
    return handleApiError(err, 'Failed to fetch orders.');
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
    const parsed = orderCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid checkout information.' },
        { status: 400 }
      );
    }

    const session = await getAuthSession(request);
    const order = await createOrderFromInput(parsed.data, session?.userId ?? null);

    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    return handleApiError(err, 'Unable to place order.');
  }
}

import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { UserModel } from '@/models/User';

const customerPatchSchema = z.object({
  isActive: z.boolean().optional(),
  role: z.enum(['customer', 'admin']).optional(),
});

export async function PATCH(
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
      return NextResponse.json({ error: 'Invalid user ID.' }, { status: 400 });
    }

    const body = await request.json();
    const parsed = customerPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid customer update payload.' }, { status: 400 });
    }

    if (id === auth.session.userId && parsed.data.role === 'customer') {
      return NextResponse.json(
        { error: 'You cannot remove your own administrator role.' },
        { status: 400 }
      );
    }

    if (id === auth.session.userId && parsed.data.isActive === false) {
      return NextResponse.json(
        { error: 'You cannot deactivate your own active session account.' },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await UserModel.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true,
    })
      .select('-passwordHash')
      .lean();

    if (!updated) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }

    return NextResponse.json({
      customer: {
        id: String(updated._id),
        name: updated.name,
        email: updated.email,
        role: updated.role,
        city: updated.city,
        isActive: updated.isActive,
      },
    });
  } catch (err) {
    return handleApiError(err, 'Failed to update customer.');
  }
}

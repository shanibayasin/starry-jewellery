import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { hashPassword } from '../src/lib/auth';
import { connectDB } from '../src/lib/db';
import { UserModel } from '../src/models/User';

dotenv.config({ path: '.env.local' });

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Set a valid ADMIN_EMAIL in .env.local.');
  }
  if (!password || password.length < 20) {
    throw new Error('Set an ADMIN_PASSWORD of at least 20 characters in .env.local.');
  }

  await connectDB();

  const admin = await UserModel.findOne({ role: 'admin' })
    .sort({ createdAt: 1 })
    .select('_id')
    .lean();
  const emailConflict = await UserModel.findOne({
    email,
    ...(admin ? { _id: { $ne: admin._id } } : {}),
  })
    .select('_id')
    .lean();

  if (emailConflict) {
    throw new Error('ADMIN_EMAIL is already assigned to a different account. No account was changed.');
  }

  const passwordHash = await hashPassword(password);
  if (admin) {
    const result = await UserModel.updateOne(
      { _id: admin._id, role: 'admin' },
      {
        $set: { email, passwordHash, isActive: true },
        $inc: { authVersion: 1 },
      }
    );
    if (result.matchedCount !== 1 || result.modifiedCount !== 1) {
      throw new Error('The existing admin account was not updated.');
    }
    console.log(`Updated the existing admin account for ${email}. Password was not printed.`);
  } else {
    await UserModel.create({
      name: 'starry Store Administrator',
      email,
      passwordHash,
      role: 'admin',
      isActive: true,
    });
    console.log(`Created an admin account for ${email}. Password was not printed.`);
  }
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : 'Admin provisioning failed.');
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

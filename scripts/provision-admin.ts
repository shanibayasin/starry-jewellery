import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { hashPassword } from '../src/lib/auth';
import { connectDB } from '../src/lib/db';
import { UserModel } from '../src/models/User';
import { promptForStrongAdminPassword } from './adminPasswordPrompt';

dotenv.config({ path: '.env.local' });

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Set a valid ADMIN_EMAIL in the environment.');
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

  const password = await promptForStrongAdminPassword();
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

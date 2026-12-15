import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import dotenv from 'dotenv';
import { hashPassword } from '../src/lib/auth';
import { connectDB } from '../src/lib/db';
import { UserModel } from '../src/models/User';
import mongoose from 'mongoose';
import { promptForStrongAdminPassword } from './adminPasswordPrompt';

dotenv.config({ path: '.env.local' });

async function main() {
  if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
    throw new Error('Run this command in an interactive terminal.');
  }
  const terminal = createInterface({ input: stdin, output: stdout });
  try {
    await connectDB();
    const email = (await terminal.question('Existing admin email: ')).trim().toLowerCase();
    const admin = await UserModel.findOne({ email, role: 'admin' }).select('_id').lean();
    if (!admin) {
      throw new Error('No existing administrator account matches that email. No account was changed.');
    }

    stdout.write(`Reset password for the existing admin account ${email}? Type RESET to continue: `);
    const confirmation = (await terminal.question('')).trim();
    if (confirmation !== 'RESET') {
      throw new Error('Confirmation did not match. No account was changed.');
    }

    terminal.close();
    const password = await promptForStrongAdminPassword();
    const passwordHash = await hashPassword(password);
    const result = await UserModel.updateOne(
      { _id: admin._id, role: 'admin' },
      { $set: { passwordHash }, $inc: { authVersion: 1 } }
    );
    if (result.matchedCount !== 1 || result.modifiedCount !== 1) {
      throw new Error('The existing admin account was not updated. No reset was confirmed.');
    }
    stdout.write('Admin password updated. Sign in with the new password.\n');
  } finally {
    terminal.close();
    await mongoose.disconnect();
  }
}

main().catch((error: unknown) => {
  stdout.write(`${error instanceof Error ? error.message : 'Password reset failed.'}\n`);
  process.exitCode = 1;
});

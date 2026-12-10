import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import dotenv from 'dotenv';
import { hashPassword } from '../src/lib/auth';
import { connectDB } from '../src/lib/db';
import { UserModel } from '../src/models/User';
import mongoose from 'mongoose';

dotenv.config({ path: '.env.local' });

function readHidden(prompt: string): Promise<string> {
  const input = stdin;
  if (!input.isTTY || typeof input.setRawMode !== 'function') {
    return Promise.reject(new Error('Run this command in an interactive terminal.'));
  }

  stdout.write(prompt);
  input.setRawMode(true);
  input.resume();

  return new Promise((resolve, reject) => {
    let value = '';
    const onData = (chunk: Buffer) => {
      for (const char of chunk.toString('utf8')) {
        if (char === '\u0003') {
          input.removeListener('data', onData);
          input.setRawMode(false);
          input.pause();
          reject(new Error('Password reset cancelled.'));
          return;
        }
        if (char === '\r' || char === '\n') {
          input.removeListener('data', onData);
          input.setRawMode(false);
          input.pause();
          stdout.write('\n');
          resolve(value);
          return;
        }
        if (char === '\u0008' || char === '\u007f') {
          value = value.slice(0, -1);
          continue;
        }
        if (char >= ' ') value += char;
      }
    };
    input.on('data', onData);
  });
}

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
    const password = await readHidden('New password (minimum 12 characters): ');
    const confirmationPassword = await readHidden('Confirm new password: ');
    if (password.length < 12) {
      throw new Error('Password must be at least 12 characters. No account was changed.');
    }
    if (password !== confirmationPassword) {
      throw new Error('Passwords do not match. No account was changed.');
    }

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

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { ProductModel } from '../src/models/Product';

dotenv.config({ path: '.env.local' });

async function main() {
  const apply = process.argv.includes('--apply');
  const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const filter = {
    isNewArrival: true,
    createdAt: { $lt: cutoff },
  };

  await connectDB();
  try {
    const affectedCount = await ProductModel.countDocuments(filter);
    if (!apply) {
      console.log(
        `Dry run: ${affectedCount} New Arrival product(s) older than ${cutoff.toISOString()} would be disabled.`
      );
      return;
    }

    const result = await ProductModel.updateMany(filter, {
      $set: { isNewArrival: false },
    });
    console.log(`Disabled New Arrival on ${result.modifiedCount} product(s).`);
  } finally {
    await mongoose.disconnect();
  }
}

void main().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : 'New Arrival migration failed.'
  );
  process.exitCode = 1;
});

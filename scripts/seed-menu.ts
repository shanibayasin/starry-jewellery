import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { DEFAULT_FOOTER_LINKS } from '../src/data/defaultFooterLinks';
import { connectDB } from '../src/lib/db';
import { MenuLinkModel } from '../src/models/MenuLink';

dotenv.config({ path: '.env.local' });

async function main() {
  await connectDB();
  const existingCount = await MenuLinkModel.countDocuments({ kind: 'footer' });
  if (existingCount > 0) {
    console.log(`Skipped footer menu seed: ${existingCount} footer link(s) already exist.`);
    return;
  }

  const created = await MenuLinkModel.insertMany(
    DEFAULT_FOOTER_LINKS.map((link, index) => ({
      ...link,
      kind: 'footer' as const,
      sortOrder: index + 1,
      isActive: true,
    }))
  );
  console.log(`Seeded ${created.length} default footer links.`);
}

main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Failed to seed footer menu links:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

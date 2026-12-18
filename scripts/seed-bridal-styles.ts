import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { CategoryModel } from '../src/models/Category';

dotenv.config({ path: '.env.local' });

const BRIDAL_STYLES = [
  { name: 'Kundan', slug: 'kundan' },
  { name: 'Polki', slug: 'polki' },
  { name: 'Pearl', slug: 'pearl' },
  { name: 'Meenakari', slug: 'meenakari' },
  { name: 'Zircon', slug: 'zircon' },
  { name: 'Statement Sets', slug: 'statement-sets' },
] as const;

async function main() {
  await connectDB();
  for (const [index, style] of BRIDAL_STYLES.entries()) {
    const existing = await CategoryModel.findOne({
      $or: [
        { slug: style.slug },
        { isJewelleryStyle: true, sortOrder: index + 1 },
      ],
    })
      .select('slug isJewelleryStyle')
      .lean();
    if (existing) {
      if (existing.isJewelleryStyle !== true) {
        throw new Error(`The category slug "${style.slug}" is already in use.`);
      }
      continue;
    }

    await CategoryModel.create({
      ...style,
      description: `${style.name} Bridal jewellery style for the Bridal Collection.`,
      tagline: style.name,
      audience: 'Women',
      image: '',
      imagePublicId: '',
      imagePosition: 'center center',
      isBridalCategory: true,
      isJewelleryStyle: true,
      parentId: null,
      sortOrder: index + 1,
      showOnHomepage: false,
      showInMenu: false,
      menuOrder: index + 1,
      isActive: true,
    });
  }
  console.log(`Ensured ${BRIDAL_STYLES.length} Bridal jewellery styles.`);
}

void main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Failed to seed Bridal jewellery styles:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

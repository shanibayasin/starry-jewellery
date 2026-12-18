import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { BRIDAL_ROOT_COLLECTION, DEFAULT_BRIDAL_COLLECTIONS } from '../src/data/bridalCollections';
import { connectDB } from '../src/lib/db';
import { CollectionModel } from '../src/models/Collection';
import { ProductModel } from '../src/models/Product';

const BRIDAL_PRODUCT_CATEGORY_SLUGS = [
  'bridal-bangles',
  'bridal-earrings',
  'bridal-hair-accessories',
  'bridal-jewelry-sets',
  'bridal-necklaces',
];

dotenv.config({ path: '.env.local' });

async function seedCollection(input: {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  sortOrder: number;
  isWeddingOccasion: boolean;
}) {
  const { isWeddingOccasion, ...collection } = input;
  if (collection.slug === 'baraat-collection') {
    await CollectionModel.updateOne(
      { slug: 'barat-collection' },
      { $set: { slug: collection.slug, name: collection.name } }
    );
  }
  await CollectionModel.findOneAndUpdate(
    { slug: collection.slug },
    {
      $set: { isBridalCollection: true, isWeddingOccasion },
      $setOnInsert: {
        ...collection,
        productIds: [],
        isActive: true,
        featuredOnHome: false,
      },
    },
    {
      upsert: true,
      returnDocument: 'after',
      setDefaultsOnInsert: true,
      runValidators: true,
    }
  );
}

async function main() {
  await connectDB();
  await seedCollection({
    ...BRIDAL_ROOT_COLLECTION,
    sortOrder: 1,
    isWeddingOccasion: false,
  });
  for (const [index, collection] of DEFAULT_BRIDAL_COLLECTIONS.entries()) {
    await seedCollection({
      ...collection,
      sortOrder: index + 2,
    });
  }

  await ProductModel.updateMany(
    {
      isActive: true,
      $or: [
        { categorySlug: { $in: BRIDAL_PRODUCT_CATEGORY_SLUGS } },
        {
          collectionSlug: {
            $in: DEFAULT_BRIDAL_COLLECTIONS.map((collection) => collection.slug),
          },
        },
      ],
    },
    { $addToSet: { collectionSlugs: BRIDAL_ROOT_COLLECTION.slug } }
  );
  await ProductModel.updateMany(
    { isActive: true, categorySlug: { $in: ['bridal-jewelry-sets', 'bridal-sets'] } },
    { $addToSet: { collectionSlugs: 'complete-bridal-sets' } }
  );
  console.log(`Ensured ${DEFAULT_BRIDAL_COLLECTIONS.length + 1} bridal collections.`);
}

void main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Failed to seed bridal collections:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

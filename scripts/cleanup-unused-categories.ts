import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { CategoryModel } from '../src/models/Category';
import { ProductModel } from '../src/models/Product';
import { normalizeCategorySortOrder } from '../src/services/categoryService';

dotenv.config({ path: '.env.local' });

const KEEP_CATEGORY_KEYS = new Set(
  [
    'Bridal Sets',
    'Bridal Jewellery Sets',
    'Bridal Jewelry Sets',
    'bridal-sets',
    'bridal-jewelry-sets',
    'jewelry-sets',
    'Earrings',
    'Necklaces',
    'Chains',
    'Rings',
    'Bangles',
    'Bracelets',
    'Tennis Bracelets',
    'Anklets',
    'Anklets (Payal)',
    'anklets-payal',
    'Matha Patti',
  ].map(normalizeKey)
);

function normalizeKey(value: unknown): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function linkedProduct(
  product: {
    category?: unknown;
    categorySlug?: unknown;
    categoryLabel?: unknown;
    secondaryCategories?: unknown;
  },
  category: { _id: unknown; slug?: unknown; name?: unknown }
) {
  const categoryId = String(category._id);
  const slugKey = normalizeKey(category.slug);
  const nameKey = normalizeKey(category.name);
  const assignedValues = [
    product.category,
    product.categorySlug,
    product.categoryLabel,
    ...(Array.isArray(product.secondaryCategories) ? product.secondaryCategories : []),
  ];

  return assignedValues.some((value) => {
    const assigned = String(value ?? '');
    return assigned === categoryId || normalizeKey(assigned) === slugKey || normalizeKey(assigned) === nameKey;
  });
}

function childOf(
  child: {
    _id: unknown;
    parentId?: unknown;
    parentCategorySlug?: unknown;
    parentCategory?: unknown;
  },
  category: { _id: unknown; slug?: unknown; name?: unknown }
) {
  const categoryId = String(category._id);
  const slugKey = normalizeKey(category.slug);
  const nameKey = normalizeKey(category.name);
  const parent = child.parentCategory;
  const parentValue =
    parent && typeof parent === 'object'
      ? (parent as Record<string, unknown>).slug ?? (parent as Record<string, unknown>).name
      : parent;
  const parentValues = [child.parentId, child.parentCategorySlug, parentValue];

  return (
    String(child._id) !== categoryId &&
    parentValues.some((value) => {
      const assigned = String(value ?? '');
      return assigned === categoryId || normalizeKey(assigned) === slugKey || normalizeKey(assigned) === nameKey;
    })
  );
}

async function main() {
  const args = new Set(process.argv.slice(2));
  if (args.has('--apply') && args.has('--dry-run')) {
    throw new Error('Choose either --dry-run or --apply, not both.');
  }
  const apply = args.has('--apply');

  await connectDB();
  const [categories, products] = await Promise.all([
    CategoryModel.find({}).lean(),
    ProductModel.collection
      .find({})
      .project({ category: 1, categorySlug: 1, categoryLabel: 1, secondaryCategories: 1 })
      .toArray(),
  ]);
  const candidates = categories.filter((category) => {
    const keepKeys = [category.name, category.slug].map(normalizeKey);
    if (keepKeys.some((key) => KEEP_CATEGORY_KEYS.has(key))) return false;
    return (
      !products.some((product) => linkedProduct(product, category)) &&
      !categories.some((child) => childOf(child, category))
    );
  });

  if (!apply) {
    console.log(
      JSON.stringify(
        {
          mode: 'dry-run',
          wouldDelete: candidates.map((category) => ({
            id: String(category._id),
            name: category.name,
            slug: category.slug,
          })),
        },
        null,
        2
      )
    );
    return;
  }

  if (candidates.length > 0) {
    await CategoryModel.deleteMany({
      _id: { $in: candidates.map((category) => category._id) },
    });
    await normalizeCategorySortOrder();
  }
  console.log(`Deleted ${candidates.length} unused category record(s).`);
}

void main()
  .catch((error: unknown) => {
    console.error(
      'Category cleanup failed:',
      error instanceof Error ? error.message : 'Unknown error.'
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

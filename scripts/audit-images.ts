import { createHash } from 'node:crypto';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { CategoryModel } from '../src/models/Category';
import { ProductModel } from '../src/models/Product';

dotenv.config({ path: '.env.local' });

type ImageAuditItem = {
  key: string;
  type: 'category' | 'product';
  name: string;
  slug: string;
  imageUrls: string[];
};

function normalizeImageUrl(value: string): string {
  const trimmed = value.trim();
  try {
    const url = new URL(trimmed);
    url.hash = '';
    return url.href;
  } catch {
    return trimmed.split('#', 1)[0];
  }
}

function imageFingerprint(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

function toImageList(value: unknown): string[] {
  const values = Array.isArray(value) ? value : [value];
  return [
    ...new Set(
      values
        .filter((image): image is string => typeof image === 'string')
        .map(normalizeImageUrl)
        .filter(Boolean)
    ),
  ];
}

async function main() {
  await connectDB();

  const [categories, products] = await Promise.all([
    CategoryModel.find({})
      .select('name slug image')
      .sort({ slug: 1 })
      .lean(),
    ProductModel.find({})
      .select('name slug images')
      .sort({ slug: 1 })
      .lean(),
  ]);

  const items: ImageAuditItem[] = [
    ...categories.map((category) => ({
      key: `category:${String(category._id)}`,
      type: 'category' as const,
      name: category.name,
      slug: category.slug,
      imageUrls: toImageList(category.image),
    })),
    ...products.map((product) => ({
      key: `product:${String(product._id)}`,
      type: 'product' as const,
      name: product.name,
      slug: product.slug,
      imageUrls: toImageList(product.images),
    })),
  ];

  const imageItems = new Map<string, Set<string>>();
  for (const item of items) {
    for (const imageUrl of item.imageUrls) {
      const users = imageItems.get(imageUrl) ?? new Set<string>();
      users.add(item.key);
      imageItems.set(imageUrl, users);
    }
  }

  const duplicateUrls = new Set(
    [...imageItems.entries()]
      .filter(([, users]) => users.size > 1)
      .map(([imageUrl]) => imageUrl)
  );
  const itemSummary = (item: ImageAuditItem) => ({
    type: item.type,
    name: item.name,
    slug: item.slug,
  });
  const duplicateImages = [...duplicateUrls].map((imageUrl) => ({
    imageFingerprint: imageFingerprint(imageUrl),
    items: items
      .filter((item) => item.imageUrls.includes(imageUrl))
      .map(itemSummary),
  }));
  const missingImages = items.filter((item) => item.imageUrls.length === 0).map(itemSummary);
  const duplicatedItems = items
    .map((item) => ({
      ...itemSummary(item),
      duplicateImages: item.imageUrls
        .filter((imageUrl) => duplicateUrls.has(imageUrl))
        .map(imageFingerprint),
    }))
    .filter((item) => item.duplicateImages.length > 0);

  console.log(
    JSON.stringify(
      {
        scanned: { categories: categories.length, products: products.length },
        missingImages,
        duplicatedItems,
        duplicateImages,
      },
      null,
      2
    )
  );
}

void main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Failed to audit category and product images:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

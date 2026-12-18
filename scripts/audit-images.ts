import { createHash } from 'node:crypto';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { extractCloudinaryPublicId } from '../src/lib/cloudinaryImage';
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

type ProductImageAuditItem = ImageAuditItem & { id: string };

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

function imageIdentity(value: string): string {
  const publicId = extractCloudinaryPublicId(value);
  return publicId ? `cloudinary:${publicId}` : `url:${normalizeImageUrl(value)}`;
}

function isCloudinaryImage(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname !== 'res.cloudinary.com') return false;
    const segments = url.pathname.split('/').filter(Boolean);
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
    return (
      segments[1] === 'image' &&
      segments[2] === 'upload' &&
      (!cloudName || segments[0] === cloudName)
    );
  } catch {
    return false;
  }
}

async function main() {
  await connectDB();

  const [categories, products] = await Promise.all([
    CategoryModel.find({})
      .select('name slug image')
      .sort({ slug: 1 })
      .lean(),
    ProductModel.find({})
      .select('_id name slug images')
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

  const productItems: ProductImageAuditItem[] = products.map((product) => ({
    id: String(product._id),
    key: `product:${String(product._id)}`,
    type: 'product',
    name: product.name,
    slug: product.slug,
    imageUrls: toImageList(product.images),
  }));
  const alternateImageOwners = new Map<
    string,
    { imageUrl: string; products: Map<string, { name: string; slug: string }> }
  >();
  for (const product of products) {
    const alternateImage = Array.isArray(product.images) ? product.images[1] : undefined;
    if (typeof alternateImage !== 'string' || !alternateImage.trim()) continue;
    const imageUrl = normalizeImageUrl(alternateImage);
    const identity = imageIdentity(imageUrl);
    const entry = alternateImageOwners.get(identity) ?? {
      imageUrl,
      products: new Map<string, { name: string; slug: string }>(),
    };
    entry.products.set(String(product._id), { name: product.name, slug: product.slug });
    alternateImageOwners.set(identity, entry);
  }
  const sharedProductAlternateImages = [...alternateImageOwners.entries()]
    .filter(([, entry]) => entry.products.size > 1)
    .map(([identity, entry]) => ({
      imageFingerprint: imageFingerprint(identity),
      imageUrl: entry.imageUrl,
      products: [...entry.products.values()],
    }));
  const nonCloudinaryProductImages = productItems.flatMap((product) =>
    product.imageUrls
      .filter((imageUrl) => !isCloudinaryImage(imageUrl))
      .map((imageUrl) => ({
        name: product.name,
        slug: product.slug,
        imageUrl,
      }))
  );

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
        cloudinaryCloudNameConfigured: Boolean(process.env.CLOUDINARY_CLOUD_NAME?.trim()),
        missingImages,
        duplicatedItems,
        duplicateImages,
        sharedProductAlternateImages,
        nonCloudinaryProductImages,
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

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { ProductModel } from '../src/models/Product';

dotenv.config({ path: '.env.local' });

type AuditEntry = {
  imageCount: number;
  products: Map<string, { name: string; slug: string }>;
};

function sanitizedUrl(value: string): string {
  try {
    const url = new URL(value);
    return `${url.origin}${url.pathname}`;
  } catch {
    return value.trim().slice(0, 200);
  }
}

function addAuditEntry(
  entries: Map<string, AuditEntry>,
  key: string,
  product: { id: string; name: string; slug: string }
): void {
  const entry = entries.get(key) ?? { imageCount: 0, products: new Map() };
  entry.imageCount += 1;
  entry.products.set(product.id, { name: product.name, slug: product.slug });
  entries.set(key, entry);
}

async function main(): Promise<void> {
  await connectDB();
  const products = await ProductModel.find({})
    .select('_id name slug images')
    .sort({ slug: 1 })
    .lean();

  const cloudNames = new Map<string, AuditEntry>();
  const localImages = new Map<string, AuditEntry>();
  const nonCloudinaryImages = new Map<string, AuditEntry>();
  const invalidImages = new Map<string, AuditEntry>();

  for (const product of products) {
    const owner = {
      id: String(product._id),
      name: product.name,
      slug: product.slug,
    };
    const images = Array.isArray(product.images) ? product.images : [];

    for (const rawImage of images) {
      if (typeof rawImage !== 'string' || !rawImage.trim()) {
        addAuditEntry(invalidImages, String(rawImage), owner);
        continue;
      }

      const image = rawImage.trim();
      if (image.startsWith('/images/')) {
        addAuditEntry(localImages, image, owner);
        continue;
      }

      try {
        const url = new URL(image);
        const segments = url.pathname.split('/').filter(Boolean);
        if (
          url.protocol === 'https:' &&
          url.hostname === 'res.cloudinary.com' &&
          segments[1] === 'image' &&
          segments[2] === 'upload' &&
          segments[0]
        ) {
          addAuditEntry(cloudNames, segments[0], owner);
        } else {
          addAuditEntry(nonCloudinaryImages, sanitizedUrl(image), owner);
        }
      } catch {
        addAuditEntry(invalidImages, sanitizedUrl(image), owner);
      }
    }
  }

  const summarize = (entries: Map<string, AuditEntry>) =>
    [...entries.entries()].map(([key, value]) => ({
      key,
      imageCount: value.imageCount,
      productCount: value.products.size,
      products: [...value.products.values()],
    }));

  console.log(
    JSON.stringify(
      {
        readOnly: true,
        productCount: products.length,
        cloudNames: summarize(cloudNames),
        localImageCount: [...localImages.values()].reduce(
          (total, entry) => total + entry.imageCount,
          0
        ),
        localImages: summarize(localImages),
        nonCloudinaryImages: summarize(nonCloudinaryImages),
        invalidImages: summarize(invalidImages),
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
      'Product image audit failed:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

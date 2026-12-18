import fs from 'node:fs/promises';
import type { Dirent } from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import {
  getCloudinaryImageByPublicId,
  isCloudinaryConfigured,
  uploadImageBufferToCloudinary,
} from '../src/lib/cloudinary';
import { connectDB } from '../src/lib/db';
import { CategoryModel } from '../src/models/Category';
import { ProductModel } from '../src/models/Product';

dotenv.config({ path: '.env.local' });

type PhotoFile = {
  path: string;
  publicId: string;
};

type ProductPhotoBatch = {
  categorySlug: string;
  productSlug: string;
  photos: PhotoFile[];
};

type SummaryRow = {
  category: string;
  product: string;
  result: string;
  photos: number;
  details: string;
};

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const photosRoot = path.join(process.cwd(), 'photos');

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && 'code' in error;
}

function imageErrorMessage(error: unknown): string {
  const nestedError =
    typeof error === 'object' && error !== null && 'error' in error ? error.error : undefined;
  const message =
    error instanceof Error
      ? error.message
      : typeof nestedError === 'object' &&
          nestedError !== null &&
          'message' in nestedError &&
          typeof nestedError.message === 'string'
        ? nestedError.message
        : 'Unexpected error.';
  return message
    .replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    .replace(
      /(CLOUDINARY_API_KEY|CLOUDINARY_API_SECRET|api[_-]?key|api[_-]?secret|password|token)\s*[:=]\s*[^,\s]+/gi,
      '$1=[redacted]'
    )
    .replace(/([?&][^=&#\s]+)=([^&#\s]+)/g, '$1=[redacted]')
    .replace(/https?:\/\/[^/@\s]+:[^/@\s]+@/g, 'https://[redacted]@');
}

function parseOptions(
  args: string[]
): { dryRun: boolean; force: boolean; skipCloudinaryLookup: boolean } {
  const allowedOptions = ['--dry-run', '--force', '--skip-cloudinary-lookup'];
  const unknownOptions = args.filter((arg) => !allowedOptions.includes(arg));
  if (unknownOptions.length > 0) {
    throw new Error(`Unknown option(s): ${unknownOptions.join(', ')}`);
  }
  return {
    dryRun: args.includes('--dry-run'),
    force: args.includes('--force'),
    skipCloudinaryLookup: args.includes('--skip-cloudinary-lookup'),
  };
}

async function discoverPhotoBatches(): Promise<{
  batches: ProductPhotoBatch[];
  issues: SummaryRow[];
}> {
  const batches: ProductPhotoBatch[] = [];
  const issues: SummaryRow[] = [];
  let categoryEntries: Dirent<string>[];

  try {
    categoryEntries = await fs.readdir(photosRoot, { withFileTypes: true });
  } catch (error: unknown) {
    if (isNodeError(error) && error.code === 'ENOENT') {
      return {
        batches,
        issues: [
          {
            category: '-',
            product: '-',
            result: 'failed',
            photos: 0,
            details: 'Create ./photos/<category-slug>/ and add product JPG files.',
          },
        ],
      };
    }
    throw error;
  }

  for (const categoryEntry of categoryEntries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (!categoryEntry.isDirectory()) continue;
    const categorySlug = categoryEntry.name;
    if (!slugPattern.test(categorySlug)) {
      issues.push({
        category: categorySlug,
        product: '-',
        result: 'skipped',
        photos: 0,
        details: 'Category folder must use a lowercase slug.',
      });
      continue;
    }

    let files: Dirent<string>[];
    try {
      files = await fs.readdir(path.join(photosRoot, categorySlug), { withFileTypes: true });
    } catch (error: unknown) {
      issues.push({
        category: categorySlug,
        product: '-',
        result: 'failed',
        photos: 0,
        details: imageErrorMessage(error),
      });
      continue;
    }

    const products = new Map<string, Map<number, PhotoFile>>();
    for (const file of files.sort((a, b) => a.name.localeCompare(b.name))) {
      if (!file.isFile() || !file.name.toLowerCase().endsWith('.jpg')) continue;
      const fileSlug = file.name.slice(0, -4);
      const suffixMatch = /^(.*)-([12])$/.exec(fileSlug);
      const productSlug = suffixMatch?.[1] ?? fileSlug;
      const suffixOrder = suffixMatch ? Number(suffixMatch[2]) : 0;

      if (!slugPattern.test(productSlug)) {
        issues.push({
          category: categorySlug,
          product: file.name,
          result: 'skipped',
          photos: 0,
          details: 'Photo filename must be <product-slug>.jpg, optionally followed by -1 or -2.',
        });
        continue;
      }

      const productPhotos = products.get(productSlug) ?? new Map<number, PhotoFile>();
      if (productPhotos.has(suffixOrder)) {
        issues.push({
          category: categorySlug,
          product: productSlug,
          result: 'failed',
          photos: 0,
          details: `Multiple files resolve to image slot ${suffixOrder}.`,
        });
        continue;
      }
      productPhotos.set(suffixOrder, {
        path: path.join(photosRoot, categorySlug, file.name),
        publicId: fileSlug,
      });
      products.set(productSlug, productPhotos);
    }

    for (const [productSlug, photos] of products) {
      batches.push({
        categorySlug,
        productSlug,
        photos: [...photos.entries()]
          .sort(([left], [right]) => left - right)
          .map(([, photo]) => photo),
      });
    }
  }

  batches.sort(
    (left, right) =>
      left.categorySlug.localeCompare(right.categorySlug) ||
      left.productSlug.localeCompare(right.productSlug)
  );
  return { batches, issues };
}

function productNameFromSlug(slug: string): string {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function genderForAudience(audience: string): 'Women' | 'Men' | 'Girls' | 'Unisex' {
  if (audience === 'Men') return 'Men';
  if (audience === 'Youth') return 'Girls';
  if (audience === 'Curated') return 'Unisex';
  return 'Women';
}

async function createDraftSku(categorySlug: string, productSlug: string): Promise<string> {
  const baseSku = `PHOTO-${categorySlug}-${productSlug}`.toUpperCase();
  let sku = baseSku;
  let suffix = 1;
  while (await ProductModel.exists({ sku })) {
    sku = `${baseSku}-${suffix}`;
    suffix += 1;
  }
  return sku;
}

async function uploadPhoto(
  photo: PhotoFile,
  categorySlug: string,
  force: boolean,
  skipCloudinaryLookup: boolean
): Promise<{ url: string; publicId: string }> {
  const folder = `starry-jewellery/${categorySlug}`;
  const publicId = `${folder}/${photo.publicId}`;
  if (!force && !skipCloudinaryLookup) {
    const existing = await getCloudinaryImageByPublicId(publicId);
    if (existing) return existing;
  }

  const buffer = await fs.readFile(photo.path);
  try {
    return await uploadImageBufferToCloudinary(buffer, folder, {
      publicId: photo.publicId,
      overwrite: force,
    });
  } catch (error: unknown) {
    if (!force && !skipCloudinaryLookup) {
      const existing = await getCloudinaryImageByPublicId(publicId);
      if (existing) return existing;
    }
    throw error;
  }
}

async function processBatch(
  batch: ProductPhotoBatch,
  options: { dryRun: boolean; force: boolean; skipCloudinaryLookup: boolean }
): Promise<SummaryRow> {
  const category = await CategoryModel.findOne({ slug: batch.categorySlug })
    .select('name slug audience parentId')
    .lean();
  if (!category) {
    return {
      category: batch.categorySlug,
      product: batch.productSlug,
      result: 'skipped',
      photos: batch.photos.length,
      details: 'No matching MongoDB category exists.',
    };
  }
  const parentCategory = category.parentId
    ? await CategoryModel.findById(category.parentId).select('slug').lean()
    : null;

  const existing = await ProductModel.findOne({ slug: batch.productSlug })
    .select('_id images cloudinaryPublicIds')
    .lean();

  if (options.dryRun) {
    return {
      category: batch.categorySlug,
      product: batch.productSlug,
      result: existing ? (options.force ? 'would replace' : 'would merge') : 'would create draft',
      photos: batch.photos.length,
      details: options.force
        ? 'Would upload with overwrite enabled.'
        : 'Would preserve existing product images and avoid Cloudinary overwrites.',
    };
  }

  if (
    existing &&
    options.skipCloudinaryLookup &&
    batch.photos.every((photo) =>
      (existing.cloudinaryPublicIds ?? []).includes(
        `starry-jewellery/${category.slug}/${photo.publicId}`
      )
    )
  ) {
    return {
      category: category.slug,
      product: batch.productSlug,
      result: 'unchanged',
      photos: batch.photos.length,
      details: 'Cloudinary image references are already saved.',
    };
  }

  const uploaded = [];
  for (const photo of batch.photos) {
    uploaded.push(
      await uploadPhoto(photo, category.slug, options.force, options.skipCloudinaryLookup)
    );
  }

  if (existing) {
    const existingImages = (existing.images ?? []).filter(
      (image): image is string => typeof image === 'string'
    );
    const existingPublicIds = (existing.cloudinaryPublicIds ?? []).filter(
      (publicId): publicId is string => typeof publicId === 'string'
    );
    const nextImages = [
      ...new Set([
        ...uploaded.map((image) => image.url),
        ...(options.force ? [] : existingImages),
      ]),
    ];
    const nextPublicIds = [
      ...new Set([
        ...uploaded.map((image) => image.publicId),
        ...(options.force ? [] : existingPublicIds),
      ]),
    ];

    const changed =
      nextImages.length !== existingImages.length ||
      nextImages.some((image, index) => image !== existingImages[index]) ||
      nextPublicIds.length !== existingPublicIds.length ||
      nextPublicIds.some((publicId, index) => publicId !== existingPublicIds[index]) ||
      options.force;
    if (changed) {
      await ProductModel.updateOne(
        { _id: existing._id },
        { $set: { images: nextImages, cloudinaryPublicIds: nextPublicIds } }
      );
    }
    return {
      category: category.slug,
      product: batch.productSlug,
      result: changed ? 'updated' : 'unchanged',
      photos: batch.photos.length,
      details: options.force
        ? 'Replaced existing image references.'
        : 'Merged photos while preserving existing image references.',
    };
  }

  const name = productNameFromSlug(batch.productSlug);
  await ProductModel.create({
    name,
    slug: batch.productSlug,
    description: 'Photo-import draft. Complete product details in the admin panel.',
    shortDescription: 'Draft imported from product photos.',
    category: category._id,
    categorySlug: category.slug,
    categoryLabel: category.name,
    secondaryCategories: parentCategory?.slug ? [parentCategory.slug] : [],
    collectionSlug: 'everyday-fine-gold',
    gender: genderForAudience(category.audience),
    productType: 'Fashion Jewelry',
    price: 0,
    images: uploaded.map((image) => image.url),
    sku: await createDraftSku(category.slug, batch.productSlug),
    stock: 0,
    material: 'Unspecified',
    weight: 'Unspecified',
    cloudinaryPublicIds: uploaded.map((image) => image.publicId),
    featured: false,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    showOnHomepage: false,
    isActive: false,
    tag: 'Draft',
  });
  return {
    category: category.slug,
    product: batch.productSlug,
    result: 'created draft',
    photos: uploaded.length,
    details: 'Draft is inactive and ready for completion in the admin panel.',
  };
}

async function main() {
  const options = parseOptions(process.argv.slice(2));
  const { batches, issues } = await discoverPhotoBatches();
  const rows = [...issues];

  if (batches.length === 0) {
    if (rows.length === 0) {
      rows.push({
        category: '-',
        product: '-',
        result: 'skipped',
        photos: 0,
        details: 'No product JPG files found in ./photos/<category-slug>/.',
      });
    }
    console.log(options.dryRun ? 'Photo import dry run:' : 'Photo import:');
    console.table(rows);
    process.exitCode = rows.some((row) => row.result === 'failed') ? 1 : 0;
    return;
  }

  if (!options.dryRun && !isCloudinaryConfigured()) {
    throw new Error('Cloudinary environment variables are not configured.');
  }
  await connectDB();

  for (const batch of batches) {
    try {
      rows.push(await processBatch(batch, options));
    } catch (error: unknown) {
      rows.push({
        category: batch.categorySlug,
        product: batch.productSlug,
        result: 'failed',
        photos: batch.photos.length,
        details: imageErrorMessage(error),
      });
    }
  }

  console.log(
    options.dryRun
      ? `Photo import dry run${options.force ? ' (--force)' : ''}:`
      : `Photo import${options.force ? ' (--force)' : ''}:`
  );
  console.table(rows);
  const failed = rows.filter((row) => row.result === 'failed').length;
  const completed = rows.filter(
    (row) => row.result === 'created draft' || row.result === 'updated'
  ).length;
  console.log(`Summary: ${completed} completed, ${failed} failed, ${rows.length} total rows.`);
  if (failed > 0) process.exitCode = 1;
}

void main()
  .catch((error: unknown) => {
    console.error('Photo import failed:', imageErrorMessage(error));
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

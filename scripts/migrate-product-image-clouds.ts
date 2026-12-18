import { createHash } from 'node:crypto';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import {
  getCloudinaryImageByPublicId,
  uploadImageBufferToCloudinary,
} from '../src/lib/cloudinary';
import { extractCloudinaryPublicId } from '../src/lib/cloudinaryImage';
import { ProductModel } from '../src/models/Product';

dotenv.config({ path: '.env.local' });

type CloudinaryAsset = {
  cloudName: string;
  publicId: string;
  originalUrl: string;
};

function getCloudinaryAsset(value: string): CloudinaryAsset | null {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname !== 'res.cloudinary.com') return null;

    const segments = url.pathname.split('/').filter(Boolean);
    const uploadIndex = segments.indexOf('upload');
    const cloudName = segments[0];
    if (
      !cloudName ||
      segments[1] !== 'image' ||
      uploadIndex !== 2 ||
      !segments[uploadIndex + 1]
    ) {
      return null;
    }

    const assetSegments = segments.slice(uploadIndex + 1);
    while (
      assetSegments.length > 0 &&
      /^[a-z]_[^/]+(?:,[^/]+)*$/.test(assetSegments[0])
    ) {
      assetSegments.shift();
    }
    const version = assetSegments[0]?.match(/^v\d+$/)?.[0];
    if (version) assetSegments.shift();
    if (assetSegments.length === 0) return null;

    const publicId = extractCloudinaryPublicId(value);
    if (!publicId) return null;

    const originalPath = [
      '',
      cloudName,
      'image',
      'upload',
      ...(version ? [version] : []),
      ...assetSegments,
    ].join('/');
    url.pathname = originalPath;
    url.search = '';
    url.hash = '';

    return { cloudName, publicId, originalUrl: url.toString() };
  } catch {
    return null;
  }
}

function assetKey(asset: CloudinaryAsset): string {
  return `${asset.cloudName}:${asset.publicId}`;
}

async function main(): Promise<void> {
  const apply = process.argv.includes('--apply');
  const primaryCloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim().toLowerCase();
  if (!primaryCloudName) {
    throw new Error('CLOUDINARY_CLOUD_NAME must be set to the destination Cloudinary account.');
  }

  const allowedCloudNames = new Set(
    (process.env.CLOUDINARY_ALLOWED_CLOUD_NAMES ?? '')
      .split(',')
      .map((name) => name.trim().toLowerCase())
      .filter(Boolean)
  );
  const products = await (async () => {
    await connectDB();
    return ProductModel.find({})
      .select('_id name slug images')
      .sort({ slug: 1 })
      .lean();
  })();

  const assets = new Map<string, CloudinaryAsset>();
  const productUpdates = products.flatMap((product) => {
    const images = Array.isArray(product.images) ? product.images : [];
    const replacements = new Map<number, string>();

    images.forEach((image, index) => {
      if (typeof image !== 'string') return;
      const asset = getCloudinaryAsset(image);
      if (
        asset &&
        asset.cloudName.toLowerCase() !== primaryCloudName &&
        allowedCloudNames.has(asset.cloudName.toLowerCase())
      ) {
        assets.set(assetKey(asset), asset);
        replacements.set(index, assetKey(asset));
      }
    });

    return replacements.size > 0
      ? [{ product, images, replacements }]
      : [];
  });

  const audit = {
    mode: apply ? 'apply' : 'dry-run',
    primaryCloudName,
    sourceCloudNames: [...new Set([...assets.values()].map((asset) => asset.cloudName))],
    imageReferencesToMigrate: productUpdates.reduce(
      (total, update) => total + update.replacements.size,
      0
    ),
    uniqueAssetsToMigrate: assets.size,
    productsToUpdate: productUpdates.length,
  };
  console.log(JSON.stringify(audit, null, 2));
  if (!apply || assets.size === 0) return;

  const uploadedUrls = new Map<string, string>();
  for (const [key, asset] of assets) {
    const destinationPublicId = `legacy-imports/${createHash('sha256')
      .update(key)
      .digest('hex')}`;
    const fullDestinationPublicId = `starry-jewellery/products/${destinationPublicId}`;
    const existing = await getCloudinaryImageByPublicId(fullDestinationPublicId);
    if (existing) {
      uploadedUrls.set(key, existing.url);
      continue;
    }

    const response = await fetch(asset.originalUrl);
    if (!response.ok) {
      throw new Error(`Could not download an audited Cloudinary image (HTTP ${response.status}).`);
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    const uploaded = await uploadImageBufferToCloudinary(
      buffer,
      'starry-jewellery/products',
      { publicId: destinationPublicId, overwrite: false }
    );
    uploadedUrls.set(key, uploaded.url);
  }

  for (const { product, images, replacements } of productUpdates) {
    const nextImages = images.map((image, index) => {
      const key = replacements.get(index);
      return key ? uploadedUrls.get(key) ?? image : image;
    });
    await ProductModel.updateOne(
      { _id: product._id },
      {
        $set: {
          images: nextImages,
          cloudinaryPublicIds: nextImages
            .map((image) => extractCloudinaryPublicId(image))
            .filter(Boolean),
        },
      }
    );
  }
}

void main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Product Cloudinary migration failed:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

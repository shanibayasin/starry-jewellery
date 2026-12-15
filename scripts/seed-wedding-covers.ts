import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import sharp from 'sharp';
import { connectDB } from '../src/lib/db';
import {
  getCloudinaryImageByPublicId,
  uploadImageBufferToCloudinary,
} from '../src/lib/cloudinary';
import { CollectionModel } from '../src/models/Collection';
import { ProductModel } from '../src/models/Product';

dotenv.config({ path: '.env.local' });

const PEXELS_LICENSE_URL = 'https://www.pexels.com/photo-license/';
const OUTPUT_DIRECTORY = join(process.cwd(), 'photos', 'wedding-covers');

const covers = [
  { slug: 'nikkah-collection', name: 'Nikkah Collection', folder: 'nikkah', photoId: 39875857 },
  { slug: 'mehndi-collection', name: 'Mehndi Collection', folder: 'mehndi', photoId: 6011749 },
  { slug: 'baraat-collection', name: 'Baraat Collection', folder: 'baraat', photoId: 18556213 },
  { slug: 'walima-collection', name: 'Walima Collection', folder: 'walima', photoId: 34372567 },
  { slug: 'mayun-collection', name: 'Mayun Collection', folder: 'mayun', photoId: 12985771 },
  { slug: 'dholki-collection', name: 'Dholki Collection', folder: 'dholki', photoId: 34525656 },
  { slug: 'engagement-collection', name: 'Engagement Collection', folder: 'engagement', photoId: 29816646 },
  { slug: 'bridal-shower-collection', name: 'Bridal Shower Collection', folder: 'bridal-shower', photoId: 33682545 },
  { slug: 'rasm-e-henna-collection', name: 'Rasm-e-Henna Collection', folder: 'rasm-e-henna', photoId: 1199605 },
  { slug: 'choora-ceremony-collection', name: 'Choora Ceremony Collection', folder: 'choora-ceremony', photoId: 1297483 },
  { slug: 'wedding-guest-collection', name: 'Wedding Guest Collection', folder: 'wedding-guest', photoId: 16210460 },
  { slug: 'bridesmaid-collection', name: 'Bridesmaid Collection', folder: 'bridesmaid', photoId: 18556227 },
  { slug: 'reception-collection', name: 'Reception Collection', folder: 'reception', photoId: 9596225 },
] as const;

type CoverAsset = { buffer: Buffer; hash: string };
type UploadedAsset = { url: string; publicId: string };

async function prepareImages(): Promise<Map<string, CoverAsset>> {
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });
  const hashes = new Set<string>();
  const images = new Map<string, CoverAsset>();
  const columns = 4;
  const tileWidth = 320;
  const imageHeight = 300;
  const labelHeight = 34;

  const tiles = await Promise.all(
    covers.map(async (cover, index) => {
      const sourceUrl = `https://images.pexels.com/photos/${cover.photoId}/pexels-photo-${cover.photoId}.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg`;
      const response = await fetch(sourceUrl);
      if (!response.ok) {
        throw new Error(`Pexels download failed for ${cover.name}: HTTP ${response.status}.`);
      }
      const buffer = Buffer.from(await response.arrayBuffer());
      const metadata = await sharp(buffer).metadata();
      if (
        !metadata.width ||
        !metadata.height ||
        metadata.width < 1000 ||
        metadata.height < 700
      ) {
        throw new Error(
          `Cover image for ${cover.name} is not HD (${metadata.width ?? 0}x${metadata.height ?? 0}).`
        );
      }

      const hash = createHash('sha256').update(buffer).digest('hex');
      if (hashes.has(hash)) {
        throw new Error(`Duplicate source image detected for ${cover.name}.`);
      }
      hashes.add(hash);
      images.set(cover.slug, { buffer, hash });
      await writeFile(join(OUTPUT_DIRECTORY, `${cover.folder}.jpg`), buffer);

      const thumbnail = await sharp(buffer)
        .resize(tileWidth, imageHeight, { fit: 'contain', background: '#fff' })
        .jpeg({ quality: 78 })
        .toBuffer();
      const label = Buffer.from(
        `<svg width="${tileWidth}" height="${labelHeight}"><rect width="100%" height="100%" fill="#fff"/><text x="8" y="22" font-family="Arial" font-size="14" fill="#222">${cover.name}</text></svg>`
      );
      const tile = await sharp({
        create: {
          width: tileWidth,
          height: imageHeight + labelHeight,
          channels: 3,
          background: '#fff',
        },
      })
        .composite([
          { input: thumbnail, left: 0, top: 0 },
          { input: label, left: 0, top: imageHeight },
        ])
        .jpeg({ quality: 80 })
        .toBuffer();

      return {
        input: tile,
        left: (index % columns) * tileWidth,
        top: Math.floor(index / columns) * (imageHeight + labelHeight),
      };
    })
  );

  await sharp({
    create: {
      width: columns * tileWidth,
      height: Math.ceil(covers.length / columns) * (imageHeight + labelHeight),
      channels: 3,
      background: '#fff',
    },
  })
    .composite(tiles)
    .jpeg({ quality: 82 })
    .toFile(join(OUTPUT_DIRECTORY, 'contact-sheet.jpg'));

  console.log(`Prepared ${images.size} unique HD Pexels cover images.`);
  console.log(`Pexels license: ${PEXELS_LICENSE_URL}`);
  console.log(`Visual review sheet: ${join(OUTPUT_DIRECTORY, 'contact-sheet.jpg')}`);
  return images;
}

async function verifyDatabaseCollections() {
  await connectDB();
  const records = await CollectionModel.find({
    slug: { $in: covers.map((cover) => cover.slug) },
  })
    .select('slug name')
    .lean();
  const bySlug = new Map(records.map((record) => [record.slug, record]));
  if (records.length !== covers.length) {
    throw new Error(`Expected ${covers.length} existing wedding collections; found ${records.length}.`);
  }

  for (const cover of covers) {
    const record = bySlug.get(cover.slug);
    if (!record || record.name !== cover.name) {
      throw new Error(`Existing collection "${cover.slug}" is missing or has an unexpected name.`);
    }
    const productCount = await ProductModel.countDocuments({
      collectionSlug: cover.slug,
      isActive: true,
    });
    if (productCount !== 5) {
      throw new Error(`${cover.name} must keep its five existing active products; found ${productCount}.`);
    }
  }
}

async function importCovers(images: Map<string, CoverAsset>) {
  await verifyDatabaseCollections();
  const assets = new Map<string, UploadedAsset>();
  let uploadedCount = 0;
  let reusedCount = 0;

  for (const cover of covers) {
    const publicId = `starry-jewellery/wedding/${cover.folder}/occasion-cover`;
    const existing = await getCloudinaryImageByPublicId(publicId);
    const image = images.get(cover.slug);
    if (!image) throw new Error(`Downloaded cover is missing for ${cover.name}.`);
    const asset =
      existing ??
      (await uploadImageBufferToCloudinary(
        image.buffer,
        `starry-jewellery/wedding/${cover.folder}`,
        { publicId: 'occasion-cover', overwrite: false }
      ));
    if (existing) reusedCount += 1;
    else uploadedCount += 1;

    const response = await fetch(asset.url);
    const contentType = response.headers.get('content-type') ?? '';
    const bytes = await response.arrayBuffer();
    if (!response.ok || !contentType.startsWith('image/') || bytes.byteLength < 12000) {
      throw new Error(
        `Cloudinary verification failed for ${cover.name}: HTTP ${response.status}, ${contentType || 'no content type'}.`
      );
    }
    assets.set(cover.slug, asset);
  }

  for (const [index, cover] of covers.entries()) {
    const asset = assets.get(cover.slug);
    if (!asset) throw new Error(`Cloudinary cover is missing for ${cover.name}.`);
    await CollectionModel.updateOne(
      { slug: cover.slug, name: cover.name },
      {
        $set: {
          image: asset.url,
          cloudinaryPublicId: asset.publicId,
          isWeddingOccasion: true,
          displayOrder: index + 1,
        },
      }
    );
  }

  const saved = await CollectionModel.find({
    slug: { $in: covers.map((cover) => cover.slug) },
  })
    .select('slug image cloudinaryPublicId isWeddingOccasion displayOrder')
    .lean();
  if (
    saved.length !== covers.length ||
    saved.some(
      (record) =>
        !record.image.startsWith('https://res.cloudinary.com/') ||
        !record.cloudinaryPublicId ||
        record.isWeddingOccasion !== true
    ) ||
    new Set(saved.map((record) => record.cloudinaryPublicId)).size !== covers.length
  ) {
    throw new Error('MongoDB cover image verification failed.');
  }

  console.log(
    `Verified ${covers.length} occasion covers: ${uploadedCount} uploaded, ${reusedCount} reused, all saved in MongoDB with unique Cloudinary public IDs.`
  );
}

async function run() {
  const mode = process.argv[2] ?? '--prepare';
  if (mode !== '--prepare' && mode !== '--import') {
    throw new Error('Choose --prepare to download and inspect covers, or --import to upload and save them.');
  }

  try {
    const images = await prepareImages();
    if (mode === '--import') await importCovers(images);
  } catch (error: unknown) {
    let message = error instanceof Error ? error.message : 'Unknown error.';
    for (const key of ['MONGODB_URI', 'CLOUDINARY_URL', 'CLOUDINARY_API_SECRET']) {
      const secret = process.env[key];
      if (secret) message = message.replaceAll(secret, '[redacted]');
    }
    message = message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]');
    console.error('Wedding cover import failed:', message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

void run();

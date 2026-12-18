import fs from 'node:fs/promises';
import type { Dirent } from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: '.env.local' });

import { connectDB } from '../src/lib/db';
import {
  getCloudinaryImageByPublicId,
  uploadImageBufferToCloudinary,
} from '../src/lib/cloudinary';
import { CategoryModel } from '../src/models/Category';
import { CollectionModel } from '../src/models/Collection';
import { ProductModel } from '../src/models/Product';
import { createProduct } from '../src/services/productService';
import { isActiveNewArrival } from '../src/lib/newArrivals';

interface CategorySeed {
  name: string;
  slug: string;
  tagline: string;
  parentCategorySlug?: string;
  subcategories?: string[];
}

const categorySeeds: CategorySeed[] = [
  { name: 'Earrings', slug: 'earrings', tagline: 'Elegant earrings for every occasion', subcategories: ['Stud Earrings','Hoop Earrings','Drop Earrings','Jhumkas','Chandbali','Ear Cuffs','Pearl Earrings','Bridal Earrings'] },
  { name: 'Necklaces', slug: 'necklaces', tagline: 'Statement and everyday necklaces', subcategories: ['Pendant Necklaces','Chain Necklaces','Choker Necklaces','Pearl Necklaces','Statement Necklaces','Bridal Necklaces'] },
  { name: 'Rings', slug: 'rings', tagline: 'Rings made for meaningful moments', subcategories: ['Engagement Rings','Wedding Rings','Solitaire Rings','Couple Rings','Promise Rings','Cocktail Rings','Stackable Rings','Adjustable Rings'] },
  { name: 'Bracelets', slug: 'bracelets', tagline: 'Elegant bracelets for the wrist', subcategories: ['Chain Bracelets','Charm Bracelets','Pearl Bracelets','Tennis Bracelets','Cuff Bracelets'] },
  { name: 'Bangles', slug: 'bangles', tagline: 'Traditional and modern bangles', subcategories: ['Gold-Plated Bangles','Bridal Bangles','Stone Bangles','Kada'] },
  { name: 'Anklets', slug: 'anklets', tagline: 'Graceful anklets and payals' },
  { name: 'Nose Pins', slug: 'nose-pins', tagline: 'Delicate nose jewellery' },
  { name: 'Jewellery Sets', slug: 'jewelry-sets', tagline: 'Coordinated jewellery ensembles' },
  { name: 'Bridal Jewellery Sets', slug: 'bridal-jewelry-sets', tagline: 'Complete bridal jewellery sets' },
  { name: 'Hair Jewellery', slug: 'hair-jewelry', tagline: 'Jewellery for beautiful hair styling', subcategories: ['Hair Clips','Hair Pins','Maang Tikka','Matha Patti','Bridal Hair Accessories'] },
  { name: 'Brooches', slug: 'brooches', tagline: 'Classic and contemporary brooches' },
  { name: 'Jewellery Boxes', slug: 'jewelry-boxes', tagline: 'Keepsake jewellery storage' },
  { name: 'Jewellery Gift Sets', slug: 'jewelry-gift-sets', tagline: 'Thoughtful jewellery gifts' },
];

const subcategoryNames = categorySeeds.flatMap((category) =>
  (category.subcategories || []).map((name) => ({ name, parentSlug: category.slug }))
);

const collections = [
  'Everyday Wear','Office Wear','Casual Wear','Party Wear','Wedding Collection','Bridal Collection','Engagement Collection','Mehndi Collection','Eid Collection','Festive Collection','Anniversary Gifts','Birthday Gifts',"Valentine's Gifts",'Mother’s Day Gifts','Luxury Collection','Minimalist Jewelry','Pearl Collection','Gold-Plated Collection','Silver Jewelry Collection','New Arrivals','Best Sellers','Trending Jewelry',
];

const productNames = [
  ['Elegant Pearl Drop Earrings','Earrings','Pearl Earrings'],['Rose Gold Hoop Earrings','Earrings','Hoop Earrings'],['Traditional Gold Jhumkas','Earrings','Jhumkas'],['Crystal Chandbali Earrings','Earrings','Chandbali'],['Minimal Pearl Stud Earrings','Earrings','Stud Earrings'],['Zircon Ear Cuff','Earrings','Ear Cuffs'],['Bridal Polki Drop Earrings','Earrings','Bridal Earrings'],['Silver-Tone Casual Hoops','Earrings','Hoop Earrings'],
  ['Minimalist Heart Pendant','Necklaces','Pendant Necklaces'],['Royal Gold-Plated Necklace','Necklaces','Statement Necklaces'],['Pearl Strand Necklace','Necklaces','Pearl Necklaces'],['Kundan Bridal Choker','Necklaces','Bridal Necklaces'],['Delicate Gold Chain Necklace','Necklaces','Chain Necklaces'],['Crystal Stone Choker','Necklaces','Choker Necklaces'],['Mehndi Pearl Collar Necklace','Necklaces','Statement Necklaces'],['Classic Solitaire Pendant','Necklaces','Pendant Necklaces'],
  ['Diamond-Style Engagement Ring','Rings','Engagement Rings'],['Classic Wedding Band','Rings','Wedding Rings'],['Radiant Solitaire Ring','Rings','Solitaire Rings'],['Gold-Plated Couple Rings','Rings','Couple Rings'],['Promise Heart Ring','Rings','Promise Rings'],['Emerald-Tone Cocktail Ring','Rings','Cocktail Rings'],['Stackable Pearl Ring Set','Rings','Stackable Rings'],['Adjustable Crystal Statement Ring','Rings','Adjustable Rings'],
  ['Luxury Tennis Bracelet','Bracelets','Tennis Bracelets'],['Charm Link Bracelet','Bracelets','Charm Bracelets'],['Pearl Strand Bracelet','Bracelets','Pearl Bracelets'],['Gold Chain Bracelet','Bracelets','Chain Bracelets'],['Rose Gold Cuff Bracelet','Bracelets','Cuff Bracelets'],['Zircon Party Bracelet','Bracelets','Tennis Bracelets'],
  ['Traditional Mehndi Bangles','Bangles','Gold-Plated Bangles'],['Bridal Kundan Bangle Set','Bangles','Bridal Bangles'],['Stone-Studded Bangles','Bangles','Stone Bangles'],['Royal Gold Kada','Bangles','Kada'],['Daily Wear Gold Bangle Pair','Bangles','Gold-Plated Bangles'],['Emerald Bridal Kada','Bangles','Bridal Bangles'],
  ['Pearl Payal Anklets','Anklets','Pearl'],['Minimal Gold Chain Anklet','Anklets','Minimal'],['Mehndi Bell Anklets','Anklets','Mehndi'],['Pearl Nose Pin','Nose Pins','Classic'],['Crystal Bridal Nose Pin','Nose Pins','Bridal'],['Zircon Adjustable Nose Pin','Nose Pins','Adjustable'],
  ['Eid Special Jewelry Set','Jewellery Sets','Everyday Jewellery Sets'],['Festive Pearl Jewelry Set','Jewellery Sets','Festive Jewellery Sets'],['Bridal Kundan Necklace Set','Jewellery Sets','Bridal Jewellery Sets'],['Royal Bridal Jewelry Suite','Jewellery Sets','Bridal Jewellery Sets'],['Floral Maang Tikka','Hair Jewellery','Maang Tikka'],['Pearl Hair Clip','Hair Jewellery','Hair Clips'],['Crystal Matha Patti','Hair Jewellery','Matha Patti'],['Bridal Hair Pin Set','Hair Jewellery','Bridal Hair Accessories'],['Pearl Flower Brooch','Brooches','Fashion Brooches'],['Velvet Jewelry Gift Box','Jewellery Boxes','Jewellery Storage'],['starry Anniversary Gift Set','Jewellery Gift Sets','Anniversary'],
];

const imageFiles = [
  'gold_jhumka_earrings_1796227151935.jpg','diamond_gold_ring_1796227152462.jpg','gold_bangles_stack_1796227152887.jpg','hero_bridal_gold_set_1796227151793.jpg','couple_rings_gift_box_1796227154377.jpg','starry_hero_bridal_1796748249334.jpg','starry_hair_bow_clip_1796748249175.jpg','starry_gift_box_1796748250198.jpg','starry_bag_handbag_1796748248551.jpg','starry_perfume_fragrance_1796748249650.jpg','starry_watch_sunglasses_1796748249474.jpg','mens_signet_chain_1796227152695.jpg',
];

type ProductPhotoFile = { path: string; publicId: string };

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

async function findProductPhotoFiles(
  categorySlug: string,
  productSlug: string
): Promise<ProductPhotoFile[]> {
  const directory = path.join(process.cwd(), 'photos', categorySlug);
  let entries: Dirent<string>[];
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      'code' in error &&
      error.code === 'ENOENT'
    ) {
      return [];
    }
    throw error;
  }

  const expectedNames = [
    `${productSlug}.jpg`,
    `${productSlug}-1.jpg`,
    `${productSlug}-2.jpg`,
  ];
  const orderByName = new Map(expectedNames.map((name, index) => [name, index]));
  return entries
    .filter((entry) => entry.isFile() && orderByName.has(entry.name.toLowerCase()))
    .sort(
      (left, right) =>
        (orderByName.get(left.name.toLowerCase()) ?? 0) -
        (orderByName.get(right.name.toLowerCase()) ?? 0)
    )
    .map((entry) => ({
      path: path.join(directory, entry.name),
      publicId: entry.name.slice(0, -4),
    }));
}

function hasOtherImageOwner(
  owners: Map<string, Set<string>>,
  imageUrl: string,
  ownerId: string
): boolean {
  return [...(owners.get(imageUrl) ?? [])].some((id) => id !== ownerId);
}

function removeImageOwner(
  owners: Map<string, Set<string>>,
  imageUrl: string,
  ownerId: string
): void {
  const imageOwners = owners.get(imageUrl);
  imageOwners?.delete(ownerId);
  if (imageOwners?.size === 0) owners.delete(imageUrl);
}

function addImageOwner(
  owners: Map<string, Set<string>>,
  imageUrl: string,
  ownerId: string
): void {
  const imageOwners = owners.get(imageUrl) ?? new Set<string>();
  imageOwners.add(ownerId);
  owners.set(imageUrl, imageOwners);
}

async function uploadUniqueProductPhoto(
  photo: ProductPhotoFile,
  categorySlug: string,
  imageOwners: Map<string, Set<string>>,
  ownerId: string
): Promise<{ url: string; publicId: string }> {
  const folder = `starry-jewellery/${categorySlug}`;
  const buffer = await fs.readFile(photo.path);
  let publicId = photo.publicId;

  for (let attempt = 0; attempt < 10; attempt += 1) {
    const fullPublicId = `${folder}/${publicId}`;
    const existing = await getCloudinaryImageByPublicId(fullPublicId);
    if (existing) {
      if (!hasOtherImageOwner(imageOwners, existing.url, ownerId)) return existing;
      publicId = `${photo.publicId}-import-${attempt + 1}`;
      continue;
    }

    try {
      const uploaded = await uploadImageBufferToCloudinary(buffer, folder, {
        publicId,
        overwrite: false,
      });
      if (!hasOtherImageOwner(imageOwners, uploaded.url, ownerId)) return uploaded;
    } catch (error: unknown) {
      const racedUpload = await getCloudinaryImageByPublicId(fullPublicId);
      if (racedUpload && !hasOtherImageOwner(imageOwners, racedUpload.url, ownerId)) {
        return racedUpload;
      }
      throw error;
    }
    publicId = `${photo.publicId}-import-${attempt + 1}`;
  }

  throw new Error(`Could not allocate a unique Cloudinary image for "${photo.publicId}".`);
}

function categoryImage(slug: string) {
  const map: Record<string, string> = {
    earrings: 'gold_jhumka_earrings_1796227151935.jpg',
    necklaces: 'hero_bridal_gold_set_1796227151793.jpg',
    rings: 'diamond_gold_ring_1796227152462.jpg',
    bangles: 'gold_bangles_stack_1796227152887.jpg',
  };
  return map[slug] ? `/images/${map[slug]}` : '';
}

async function main() {
  await connectDB();

  const categoryIdBySlug = new Map<string, string>();
  const activeCategorySlugs = new Set<string>();
  for (const seed of categorySeeds) {
    const image = categoryImage(seed.slug);
    let category = await CategoryModel.findOne({ slug: seed.slug });
    if (!category) {
      category = await CategoryModel.create({
        name: seed.name,
        slug: seed.slug,
        description: seed.tagline,
        tagline: seed.tagline,
        audience: 'Women',
        image,
        parentId: null,
        isActive: Boolean(image),
      });
    } else {
      await CategoryModel.updateOne({ _id: category._id }, {
        name: seed.name,
        description: seed.tagline,
        tagline: seed.tagline,
        parentId: null,
        isActive: Boolean(category.image?.trim()),
      });
    }
    categoryIdBySlug.set(seed.slug, String(category._id));
    if (category.image?.trim()) activeCategorySlugs.add(seed.slug);
  }

  for (const sub of subcategoryNames) {
    const slug = slugify(sub.name);
    const image = categoryImage(sub.parentSlug);
    let category = await CategoryModel.findOne({ slug });
    if (!category) {
      category = await CategoryModel.create({
        name: sub.name,
        slug,
        description: `${sub.name} from starry Jewels & Accessories`,
        tagline: `${sub.name} from starry Jewels & Accessories`,
        audience: 'Women',
        image,
        parentId: categoryIdBySlug.get(sub.parentSlug) ?? null,
        isActive: Boolean(image),
      });
    } else {
      await CategoryModel.updateOne({ _id: category._id }, {
        name: sub.name,
        description: `${sub.name} from starry Jewels & Accessories`,
        tagline: `${sub.name} from starry Jewels & Accessories`,
        parentId: categoryIdBySlug.get(sub.parentSlug) ?? null,
        isActive: Boolean(category.image?.trim()),
      });
    }
    categoryIdBySlug.set(slug, String(category._id));
    if (category.image?.trim()) activeCategorySlugs.add(slug);
  }

  const collectionIds = new Map<string, string>();
  for (let i = 0; i < collections.length; i++) {
    const name = collections[i];
    const slug = slugify(name);
    let collection = await CollectionModel.findOne({ slug });
    if (!collection) {
      collection = await CollectionModel.create({
        name,
        slug,
        subtitle: `${name} from starry`,
        description: `Shop our curated ${name.toLowerCase()} collection.`,
        image: `/images/${imageFiles[i % imageFiles.length]}`,
        productIds: [],
        displayOrder: i + 1,
        isActive: true,
        featuredOnHome: i < 8,
      });
    } else {
      await CollectionModel.updateOne({ _id: collection._id }, {
        name,
        subtitle: `${name} from starry`,
        description: `Shop our curated ${name.toLowerCase()} collection.`,
        displayOrder: i + 1,
        isActive: true,
        featuredOnHome: i < 8,
      });
    }
    collectionIds.set(slug, String(collection._id));
  }

  let uploadedCount = 0;
  let createdCount = 0;
  let updatedCount = 0;
  let skippedProductCount = 0;
  const imageOwners = new Map<string, Set<string>>();
  const productsWithImages = await ProductModel.find({}).select('images').lean();
  for (const product of productsWithImages) {
    const ownerId = String(product._id);
    for (const image of new Set(product.images ?? [])) {
      if (typeof image === 'string' && image.trim()) {
        addImageOwner(imageOwners, image, ownerId);
      }
    }
  }

  for (let i = 0; i < productNames.length; i++) {
    const [name, parentCategoryName, subcategoryName] = productNames[i];
    const slug = slugify(name);
    const parentSeed = categorySeeds.find((c) => c.name === parentCategoryName);
    if (!parentSeed) throw new Error(`Missing category ${parentCategoryName}`);
    const subcategorySlug = slugify(subcategoryName);
    const categorySlug = categoryIdBySlug.has(subcategorySlug) ? subcategorySlug : parentSeed.slug;
    if (!activeCategorySlugs.has(categorySlug)) {
      skippedProductCount++;
      continue;
    }

    const existingBeforeUpload = await ProductModel.findOne({ $or: [{ slug }, { name }] });
    if (existingBeforeUpload && existingBeforeUpload.categorySlug !== categorySlug) {
      skippedProductCount++;
      continue;
    }

    const ownerId = existingBeforeUpload ? String(existingBeforeUpload._id) : `seed:${slug}`;
    const existingImages = [
      ...new Set(
        (existingBeforeUpload?.images ?? []).filter(
          (image): image is string => typeof image === 'string' && Boolean(image.trim())
        )
      ),
    ];
    const canKeepExistingImages =
      existingImages.length > 0 &&
      existingImages.every((image) => !hasOtherImageOwner(imageOwners, image, ownerId));
    if (existingBeforeUpload && existingImages.length > 0 && !canKeepExistingImages) {
      skippedProductCount++;
      continue;
    }

    let images = canKeepExistingImages ? existingImages : [];
    let publicIds = canKeepExistingImages
      ? [
          ...new Set(
            (existingBeforeUpload?.cloudinaryPublicIds ?? []).filter(
              (publicId): publicId is string =>
                typeof publicId === 'string' && Boolean(publicId.trim())
            )
          ),
        ]
      : [];

    if (!canKeepExistingImages) {
      const photoFiles = await findProductPhotoFiles(categorySlug, slug);
      if (photoFiles.length === 0) {
        skippedProductCount++;
        continue;
      }

      const uploaded = [];
      for (const photo of photoFiles) {
        uploaded.push(
          await uploadUniqueProductPhoto(photo, categorySlug, imageOwners, ownerId)
        );
      }
      images = uploaded.map((image) => image.url);
      publicIds = uploaded.map((image) => image.publicId);
      uploadedCount += uploaded.length;
    }

    const regularPrice = 1499 + (i * 1373) % 18000;
    const onSale = i % 4 === 0;
    const isNewArrival = i >= productNames.length - 6;
    const newArrivalUntil = isNewArrival
      ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      : null;
    const salePrice = onSale ? Math.round(regularPrice * 0.82) : null;
    const occasion = i % 5 === 0 ? 'Wedding Collection' : i % 5 === 1 ? 'Everyday Wear' : i % 5 === 2 ? 'Party Wear' : i % 5 === 3 ? 'Eid Collection' : 'Festive Collection';
    const collectionSlug = slugify(occasion);

    const existing = existingBeforeUpload;
    if (!existing) {
      await createProduct({
        name,
        slug,
        description: `${name} crafted for starry with premium finishing, comfortable wear and elegant Pakistani occasion styling. Presented in a keepsake gift box.`,
        shortDescription: `A refined ${name.toLowerCase()} for memorable everyday and occasion wear.`,
        category: categorySlug,
        gender: 'Women',
        productType: parentSeed.slug === 'rings' ? 'Diamond & Gemstone' : subcategoryName.toLowerCase().includes('pearl') ? 'Pearl' : parentSeed.slug === 'bridal-jewelry-sets' ? 'Polki & Kundan' : '18K Gold',
        price: regularPrice,
        discountPrice: salePrice,
        images,
        sku: `starry-${String(i + 1).padStart(3, '0')}`,
        stock: 8 + (i * 3) % 42,
        material: subcategoryName.toLowerCase().includes('pearl') ? 'Freshwater pearl and gold-plated alloy' : 'Gold-plated brass, zircon and enamel',
        weight: `${8 + (i % 12)}.${i % 10} g`,
        purityOptions: ['Champagne Gold','Silver Tone'],
        sizeOptions: ['Standard','Adjustable'],
        colors: ['Champagne Gold','Pearl White','Rose Gold'],
        occasions: [occasion],
        subcategory: subcategoryName,
        collectionSlug,
        cloudinaryPublicIds: publicIds,
        featured: i % 3 === 0,
        isBestSeller: i % 5 === 0,
        isNewArrival,
        newArrivalUntil,
        isActive: true,
        tag: i % 4 === 0 ? 'Sale' : isNewArrival ? 'New' : 'starry',
      });
      for (const image of images) addImageOwner(imageOwners, image, `seed:${slug}`);
      createdCount++;
    } else {
      await ProductModel.updateOne({ _id: existing._id }, {
        name,
        slug,
        description: `${name} crafted for starry with premium finishing, comfortable wear and elegant Pakistani occasion styling. Presented in a keepsake gift box.`,
        shortDescription: `A refined ${name.toLowerCase()} for memorable everyday and occasion wear.`,
        price: regularPrice,
        discountPrice: salePrice,
        stock: 8 + (i * 3) % 42,
        images,
        subcategory: subcategoryName,
        colors: ['Champagne Gold','Pearl White','Rose Gold'],
        occasions: [occasion],
        collectionSlug,
        cloudinaryPublicIds: publicIds,
        featured: i % 3 === 0,
        isBestSeller: i % 5 === 0,
        isNewArrival,
        newArrivalUntil,
        isActive: true,
        tag: i % 4 === 0 ? 'Sale' : isNewArrival ? 'New' : 'starry',
      });
      for (const image of existingBeforeUpload.images ?? []) {
        if (typeof image === 'string') removeImageOwner(imageOwners, image, ownerId);
      }
      for (const image of images) addImageOwner(imageOwners, image, ownerId);
      updatedCount++;
    }
  }

  const products = await ProductModel.find({ isActive: true })
    .select('_id collectionSlug occasions isNewArrival newArrivalUntil isBestSeller')
    .lean();
  for (const collection of await CollectionModel.find().lean()) {
    const matchingIds = products
      .filter((product) => {
        if (collection.slug === 'new-arrivals') return isActiveNewArrival(product);
        if (collection.slug === 'best-sellers') return Boolean((product as unknown as { isBestSeller?: boolean }).isBestSeller);
        if (collection.slug === 'trending-jewelry') return Number(String(product._id).charCodeAt(0)) % 2 === 0;
        return String(product.collectionSlug || '') === collection.slug;
      })
      .map((product) => product._id);
    await CollectionModel.updateOne({ _id: collection._id }, { productIds: matchingIds });
  }

  const categoryCount = await CategoryModel.countDocuments();
  const subcategoryCount = await CategoryModel.countDocuments({ parentCategorySlug: { $ne: null } });
  const collectionCount = await CollectionModel.countDocuments();
  const productCount = await ProductModel.countDocuments();
  const publicIdCount = await ProductModel.countDocuments({ cloudinaryPublicIds: { $exists: true, $ne: [] } });

  console.log(JSON.stringify({
    categoryCount,
    subcategoryCount,
    collectionCount,
    productCount,
    uploadedCount,
    publicIdCount,
    createdCount,
    updatedCount,
    skippedProductCount,
  }, null, 2));
}

void main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Failed to seed starry catalog:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

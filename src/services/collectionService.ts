import mongoose from 'mongoose';
import { COLLECTIONS as STATIC_COLLECTIONS } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { normalizeJewellerySpelling, normalizeStarryBrand } from '@/lib/brand';
import {
  getActiveStorefrontJewelryCategorySlugs,
} from '@/lib/catalogRules';
import { slugify } from '@/lib/validators';
import { CategoryModel } from '@/models/Category';
import { CollectionModel, type ICollection } from '@/models/Collection';
import { ProductModel } from '@/models/Product';

export interface StoreCollection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  productIds: string[];
  displayOrder: number;
  isActive: boolean;
  featuredOnHome: boolean;
}

function mapCollection(doc: ICollection | (Record<string, unknown> & { _id: unknown })): StoreCollection {
  const rawProductIds = Array.isArray(doc.productIds) ? doc.productIds : [];
  return {
    id: String(doc._id),
    name: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.name))),
    slug: String(doc.slug),
    subtitle: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.subtitle || ''))),
    description: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.description || ''))),
    image: normalizeStarryBrand(String(doc.image || '')),
    productIds: rawProductIds.map(String),
    displayOrder: Number(doc.displayOrder ?? 100),
    isActive: doc.isActive !== false,
    featuredOnHome: doc.featuredOnHome !== false,
  };
}

export async function getActiveCollectionBySlug(slug: string): Promise<StoreCollection | null> {
  const normalizedSlug = slug.toLowerCase().trim();

  if (!isMongoConfigured()) {
    const index = STATIC_COLLECTIONS.findIndex((collection) => collection.slug === normalizedSlug);
    const collection = STATIC_COLLECTIONS[index];
    return collection
      ? {
          id: collection.slug,
          name: collection.title,
          slug: collection.slug,
          subtitle: collection.subtitle,
          description: collection.description,
          image: collection.image,
          productIds: [],
          displayOrder: index + 1,
          isActive: true,
          featuredOnHome: true,
        }
      : null;
  }

  await connectDB();
  const doc = await CollectionModel.findOne({
    slug: normalizedSlug,
    isActive: true,
  }).lean();
  return doc ? mapCollection(doc) : null;
}

export async function listCollections(includeInactive = false): Promise<StoreCollection[]> {
  await connectDB();
  const filter = includeInactive ? {} : { isActive: true };
  const docs = await CollectionModel.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
  if (includeInactive || docs.length === 0) {
    return docs.map((doc) => mapCollection(doc));
  }

  const [womenCategorySlugs, menCategorySlugs] = await Promise.all([
    getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Women']),
    getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Men']),
  ]);
  const products = await ProductModel.find(
    {
      isActive: true,
      $or: [
        { gender: { $in: ['Women', 'Girls'] }, categorySlug: { $in: womenCategorySlugs } },
        { gender: 'Men', categorySlug: { $in: menCategorySlugs } },
        {
          gender: 'Unisex',
          categorySlug: { $in: [...womenCategorySlugs, ...menCategorySlugs] },
        },
      ],
    },
    { collectionSlug: 1, images: 1 }
  ).lean();

  return docs.flatMap((doc) => {
    const savedProductIds = new Set((doc.productIds ?? []).map(String));
    const matchingProducts = products.filter(
      (product) =>
        product.collectionSlug === doc.slug || savedProductIds.has(String(product._id))
    );
    if (matchingProducts.length === 0) return [];

    const collection = mapCollection(doc);
    return [{
      ...collection,
      productIds: matchingProducts.map((product) => String(product._id)),
      image: matchingProducts[0].images[0] || collection.image,
    }];
  });
}

export async function createCollection(input: {
  name: string;
  slug?: string;
  subtitle?: string;
  description?: string;
  image: string;
  productIds?: string[];
  isActive?: boolean;
  featuredOnHome?: boolean;
}): Promise<StoreCollection> {
  await connectDB();
  const slug = slugify(input.slug?.trim() || input.name);
  if (await CollectionModel.findOne({ slug }).lean()) {
    throw new Error('A collection with this name or slug already exists.');
  }

  const productIds = (input.productIds || []).filter((id) =>
    mongoose.Types.ObjectId.isValid(id)
  );
  const highest = await CollectionModel.findOne().sort({ displayOrder: -1 }).select('displayOrder').lean();
  const displayOrder = Number(highest?.displayOrder ?? 0) + 1;

  const doc = await CollectionModel.create({
    name: input.name,
    slug,
    subtitle: input.subtitle || '',
    description: input.description || '',
    image: input.image,
    productIds,
    displayOrder,
    isActive: input.isActive ?? true,
    featuredOnHome: input.featuredOnHome ?? true,
  });
  return mapCollection(doc);
}

export async function updateCollection(
  id: string,
  input: Record<string, unknown>
): Promise<StoreCollection | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const updates: Record<string, unknown> = {};
  for (const key of ['name', 'subtitle', 'description', 'image', 'isActive', 'featuredOnHome']) {
    if (input[key] !== undefined) updates[key] = input[key];
  }
  if (typeof input.slug === 'string' && input.slug.trim()) {
    updates.slug = slugify(input.slug);
  }
  if (Array.isArray(input.productIds)) {
    updates.productIds = input.productIds.filter((value): value is string =>
      typeof value === 'string' && mongoose.Types.ObjectId.isValid(value)
    );
  }
  const doc = await CollectionModel.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).lean();
  return doc ? mapCollection(doc) : null;
}

export async function deleteCollection(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;
  const deleted = await CollectionModel.findByIdAndDelete(id);
  return Boolean(deleted);
}

import mongoose from 'mongoose';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';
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
import { BRIDAL_ROOT_COLLECTION_SLUG } from '@/lib/bridalCatalog';

export interface StoreCollection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  cloudinaryPublicId: string;
  productIds: string[];
  displayOrder: number;
  isActive: boolean;
  featuredOnHome: boolean;
  isBridalCollection: boolean;
  isWeddingOccasion: boolean;
}

export function mapCollectionDoc(
  doc: ICollection | (Record<string, unknown> & { _id: unknown })
): StoreCollection {
  const rawProductIds = Array.isArray(doc.productIds) ? doc.productIds : [];
  const legacyStatus = (doc as Record<string, unknown>).status;
  const legacyIsActive =
    typeof legacyStatus === 'boolean'
      ? legacyStatus
      : typeof legacyStatus === 'string'
        ? ['active', 'published'].includes(legacyStatus.toLowerCase())
        : true;
  return {
    id: String(doc._id),
    name: normalizeJewellerySpelling(
      normalizeStarryBrand(String(doc.name ?? (doc as Record<string, unknown>).title ?? ''))
    ),
    slug: String(doc.slug),
    subtitle: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.subtitle || ''))),
    description: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.description || ''))),
    image: normalizeStarryBrand(String(doc.image || '')),
    cloudinaryPublicId: String(
      doc.cloudinaryPublicId || extractCloudinaryPublicId(String(doc.image || ''))
    ),
    productIds: rawProductIds.map(String),
    displayOrder: Number(doc.displayOrder ?? 100),
    isActive:
      typeof doc.isActive === 'boolean' ? doc.isActive : legacyIsActive,
    featuredOnHome: doc.featuredOnHome !== false,
    isBridalCollection: doc.isBridalCollection === true,
    isWeddingOccasion: doc.isWeddingOccasion === true,
  };
}

function mapStaticCollection(slug: string): StoreCollection | null {
  const index = STATIC_COLLECTIONS.findIndex((collection) => collection.slug === slug);
  const collection = STATIC_COLLECTIONS[index];
  return collection
    ? {
        id: collection.slug,
        name: collection.title,
        slug: collection.slug,
        subtitle: collection.subtitle,
        description: collection.description,
        image: collection.image,
        cloudinaryPublicId: '',
        productIds: [],
        displayOrder: index + 1,
        isActive: true,
        featuredOnHome: true,
        isBridalCollection: false,
        isWeddingOccasion: false,
      }
    : null;
}

export async function resolveCollectionSlug(slug: string): Promise<string> {
  const normalizedSlug = slug.toLowerCase().trim();
  if (!isMongoConfigured()) return normalizedSlug;

  await connectDB();
  const exact = await CollectionModel.findOne({ slug: normalizedSlug }).select('slug').lean();
  if (exact) return exact.slug;

  if (!normalizedSlug.endsWith('-collection')) {
    const occasion = await CollectionModel.findOne({
      slug: `${normalizedSlug}-collection`,
    })
      .select('slug')
      .lean();
    if (occasion) return occasion.slug;
  }
  return normalizedSlug;
}

export async function getActiveCollectionBySlug(slug: string): Promise<StoreCollection | null> {
  const normalizedSlug = await resolveCollectionSlug(slug);

  if (!isMongoConfigured()) {
    return mapStaticCollection(normalizedSlug);
  }

  await connectDB();
  const doc = await CollectionModel.findOne({ slug: normalizedSlug }).lean();
  if (doc) return doc.isActive === false ? null : mapCollectionDoc(doc);
  return mapStaticCollection(normalizedSlug);
}

export async function listCollections(
  includeInactive = false,
  kind?: 'wedding' | 'bridal' | 'general'
): Promise<StoreCollection[]> {
  if (!isMongoConfigured()) return [];
  await connectDB();
  const filter = {
    ...(includeInactive ? {} : { isActive: true }),
    ...(kind === 'wedding'
      ? { isWeddingOccasion: true }
      : kind === 'bridal'
        ? { isBridalCollection: true }
        : kind === 'general'
          ? {
              isBridalCollection: { $ne: true },
              isWeddingOccasion: { $ne: true },
              slug: { $not: /^bridal(?:-|$)/i, $ne: 'complete-bridal-sets' },
            }
          : {}),
  };
  const docs = await CollectionModel.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
  if (docs.length === 0) return [];

  const productFilter: Record<string, unknown> = includeInactive ? {} : { isActive: true };
  if (kind === 'general') {
    const bridalCategorySlugs = await CategoryModel.distinct('slug', {
      $or: [
        { isBridalCategory: true },
        { slug: /^bridal(?:-|$)/i },
        { slug: 'complete-bridal-sets' },
      ],
    });
    productFilter.$nor = [
      { collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG },
      { collectionSlugs: BRIDAL_ROOT_COLLECTION_SLUG },
      ...(bridalCategorySlugs.length
        ? [
            { categorySlug: { $in: bridalCategorySlugs } },
            { secondaryCategories: { $in: bridalCategorySlugs } },
          ]
        : []),
    ];
  } else if (kind === 'bridal' || kind === 'wedding') {
    productFilter.$and = [
      {
        $or: [
          { collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG },
          { collectionSlugs: BRIDAL_ROOT_COLLECTION_SLUG },
        ],
      },
    ];
  }
  if (!includeInactive) {
    const [womenCategorySlugs, menCategorySlugs] = await Promise.all([
      getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Women']),
      getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Men']),
    ]);
    productFilter.$or = [
      { gender: { $in: ['Women', 'Girls'] }, categorySlug: { $in: womenCategorySlugs } },
      { gender: 'Men', categorySlug: { $in: menCategorySlugs } },
      {
        gender: 'Unisex',
        categorySlug: { $in: [...womenCategorySlugs, ...menCategorySlugs] },
      },
    ];
  }
  const products = await ProductModel.find(
    productFilter,
    { collectionSlug: 1, collectionSlugs: 1, weddingEvents: 1, images: 1 }
  ).lean();

  return docs.flatMap((doc) => {
    const savedProductIds = new Set((doc.productIds ?? []).map(String));
    const matchingProducts = products.filter(
      (product) =>
        product.collectionSlug === doc.slug ||
        product.collectionSlugs?.includes(doc.slug) === true ||
        product.weddingEvents?.includes(doc.slug) === true ||
        savedProductIds.has(String(product._id))
    );
    if (matchingProducts.length === 0 && !includeInactive && kind !== 'bridal') return [];

    const collection = mapCollectionDoc(doc);
    return [{
      ...collection,
      productIds: matchingProducts.map((product) => String(product._id)),
    }];
  });
}

export async function createCollection(input: {
  name: string;
  slug?: string;
  subtitle?: string;
  description?: string;
  image: string;
  cloudinaryPublicId?: string;
  productIds?: string[];
  displayOrder?: number;
  isActive?: boolean;
  featuredOnHome?: boolean;
  isBridalCollection?: boolean;
  isWeddingOccasion?: boolean;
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
    cloudinaryPublicId: input.cloudinaryPublicId || extractCloudinaryPublicId(input.image),
    productIds,
    displayOrder: input.displayOrder ?? displayOrder,
    isActive: input.isActive ?? true,
    featuredOnHome: input.featuredOnHome ?? true,
    isBridalCollection: input.isBridalCollection ?? false,
    isWeddingOccasion: input.isWeddingOccasion ?? false,
  });
  return mapCollectionDoc(doc);
}

export async function updateCollection(
  id: string,
  input: Record<string, unknown>
): Promise<StoreCollection | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const updates: Record<string, unknown> = {};
  for (const key of [
    'name',
    'subtitle',
    'description',
    'image',
    'cloudinaryPublicId',
    'displayOrder',
    'isActive',
    'featuredOnHome',
    'isBridalCollection',
    'isWeddingOccasion',
  ]) {
    if (input[key] !== undefined) updates[key] = input[key];
  }
  if (typeof input.image === 'string' && input.cloudinaryPublicId === undefined) {
    updates.cloudinaryPublicId = extractCloudinaryPublicId(input.image);
  }
  if (typeof input.slug === 'string' && input.slug.trim()) {
    const slug = slugify(input.slug);
    const duplicate = await CollectionModel.findOne({ slug, _id: { $ne: id } }).select('_id').lean();
    if (duplicate) throw new Error('A collection with this name or slug already exists.');
    updates.slug = slug;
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
  return doc ? mapCollectionDoc(doc) : null;
}

export async function deleteCollection(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;
  const deleted = await CollectionModel.findByIdAndDelete(id);
  return Boolean(deleted);
}

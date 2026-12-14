import mongoose from 'mongoose';
import { CATEGORIES, PRODUCTS } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { normalizeStarryBrand } from '@/lib/brand';
import {
  isWomensJewelryCategorySlug,
  STOREFRONT_JEWELRY_GENDERS,
  WOMENS_JEWELRY_CATEGORY_SLUGS,
} from '@/lib/catalogRules';
import { escapeRegex, slugify } from '@/lib/validators';
import { CategoryModel, type ICategory } from '@/models/Category';
import { ProductModel } from '@/models/Product';
import type { CategoryInfo } from '@/types/store';

export function mapCategoryDoc(
  doc: ICategory | (Record<string, unknown> & { _id: unknown }),
  productCount = 0
): CategoryInfo {
  const parentSlug = (doc.parentCategorySlug as string | null | undefined) ?? null;
  const parentMeta = parentSlug
    ? CATEGORIES.find((c) => c.slug === parentSlug)
    : undefined;

  return {
    id: String(doc._id),
    slug: String(doc.slug),
    name: normalizeStarryBrand(String(doc.name)),
    tagline: normalizeStarryBrand(String(doc.tagline)),
    audience: (doc.audience as CategoryInfo['audience']) ?? 'Women',
    parentCategorySlug: parentSlug,
    parentCategory: parentMeta
      ? { slug: parentMeta.slug, name: parentMeta.name }
      : undefined,
    image: normalizeStarryBrand(String(doc.image)),
    imagePosition: (doc.imagePosition as string | undefined) ?? 'center center',
      subcategories: Array.isArray(doc.subcategories)
        ? doc.subcategories.map((subcategory) => normalizeStarryBrand(String(subcategory)))
        : [],
    isActive: doc.isActive !== false,
    productCount,
  };
}

export async function listCategories(options?: {
  includeInactive?: boolean;
}): Promise<{ categories: CategoryInfo[]; source: 'mongodb' | 'static' }> {
  if (!isMongoConfigured()) {
    const categories = CATEGORIES.map((cat) => ({
      ...cat,
      id: cat.slug,
      isActive: true,
      productCount: PRODUCTS.filter(
        (p) => p.category === cat.slug || p.secondaryCategories?.includes(cat.slug)
      ).length,
    }));
    return { categories, source: 'static' };
  }

  await connectDB();
  const docs = options?.includeInactive
    ? await CategoryModel.find({}).sort({ createdAt: 1 }).lean()
    : await CategoryModel.find({
        isActive: true,
        audience: 'Women',
        slug: { $in: [...WOMENS_JEWELRY_CATEGORY_SLUGS] },
      })
        .sort({ createdAt: 1 })
        .lean();

  if ((await CategoryModel.estimatedDocumentCount()) === 0) {
    return {
      categories: CATEGORIES.map((cat) => ({
        ...cat,
        id: cat.slug,
        isActive: true,
        productCount: PRODUCTS.filter(
          (p) => p.category === cat.slug || p.secondaryCategories?.includes(cat.slug)
        ).length,
      })),
      source: 'static',
    };
  }

  const productCounts = await ProductModel.aggregate<{ _id: string; count: number }>([
    {
      $match: {
        isActive: true,
        gender: { $in: [...STOREFRONT_JEWELRY_GENDERS] },
        categorySlug: { $in: docs.map((category) => category.slug) },
      },
    },
    {
      $project: {
        categorySlugs: {
          $setUnion: [['$categorySlug'], { $ifNull: ['$secondaryCategories', []] }],
        },
      },
    },
    { $unwind: '$categorySlugs' },
    { $group: { _id: '$categorySlugs', count: { $sum: 1 } } },
  ]);

  const countMap = new Map(productCounts.map((c) => [c._id, c.count]));

  return {
    categories: docs.map((d) => mapCategoryDoc(d, countMap.get(d.slug) ?? 0)),
    source: 'mongodb',
  };
}

export async function getCategoryBySlug(slug: string): Promise<CategoryInfo | null> {
  const normalized = slug === 'gifts' ? 'gift-collection' : slug.toLowerCase().trim();
  if (!isWomensJewelryCategorySlug(normalized)) return null;

  if (!isMongoConfigured()) {
    const cat = CATEGORIES.find((c) => c.slug === normalized);
    return cat ? { ...cat, id: cat.slug, isActive: true } : null;
  }

  await connectDB();
  const doc = await CategoryModel.findOne({
    slug: normalized,
    isActive: true,
    audience: 'Women',
  }).lean();
  if (doc) {
    return mapCategoryDoc(doc);
  }
  const fallback = CATEGORIES.find((c) => c.slug === normalized);
  return (await CategoryModel.estimatedDocumentCount()) === 0 && fallback
    ? { ...fallback, id: fallback.slug, isActive: true }
    : null;
}

export async function createCategory(input: {
  name: string;
  slug?: string;
  tagline: string;
  audience: 'Women' | 'Men' | 'Youth' | 'Curated';
  image: string;
  imagePosition?: string;
  parentCategorySlug?: string | null;
  isActive?: boolean;
  subcategories?: string[];
}): Promise<CategoryInfo> {
  await connectDB();
  const slug = slugify(input.slug?.trim() || input.name);

  const existing = await CategoryModel.findOne({
    $or: [{ slug }, { name: { $regex: `^${escapeRegex(input.name)}$`, $options: 'i' } }],
  }).lean();

  if (existing) {
    throw new Error('A category with this name or slug already exists.');
  }

  const doc = await CategoryModel.create({
    name: input.name,
    slug,
    tagline: input.tagline,
    audience: input.audience,
    image: input.image,
    imagePosition: input.imagePosition || 'center center',
    parentCategorySlug: input.parentCategorySlug || null,
    subcategories: input.subcategories?.length ? input.subcategories : [],
    isActive: input.isActive ?? true,
  });

  return mapCategoryDoc(doc);
}

export async function updateCategory(
  id: string,
  input: Partial<{
    name: string;
    slug: string;
    tagline: string;
    audience: 'Women' | 'Men' | 'Youth' | 'Curated';
    image: string;
    imagePosition?: string;
    parentCategorySlug?: string | null;
    isActive: boolean;
    subcategories?: string[];
  }>
): Promise<CategoryInfo | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;

  const updates: Record<string, unknown> = {};
  if (input.name !== undefined) updates.name = input.name;
  if (input.slug !== undefined) updates.slug = slugify(input.slug);
  if (input.tagline !== undefined) updates.tagline = input.tagline;
  if (input.audience !== undefined) updates.audience = input.audience;
  if (input.image !== undefined) updates.image = input.image;
  if (input.imagePosition !== undefined) updates.imagePosition = input.imagePosition;
  if (input.parentCategorySlug !== undefined) updates.parentCategorySlug = input.parentCategorySlug;
  if (input.isActive !== undefined) updates.isActive = input.isActive;
  if (input.subcategories !== undefined) updates.subcategories = input.subcategories;

  const updated = await CategoryModel.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).lean();

  return updated ? mapCategoryDoc(updated) : null;
}

export async function deleteCategory(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;

  const linkedProducts = await ProductModel.countDocuments({ category: id });
  if (linkedProducts > 0) {
    throw new Error(
      `Cannot delete category while ${linkedProducts} product(s) are assigned to it.`
    );
  }

  const deleted = await CategoryModel.findByIdAndDelete(id);
  return Boolean(deleted);
}

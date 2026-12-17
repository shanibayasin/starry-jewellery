import mongoose from 'mongoose';
import { CATEGORIES, PRODUCTS } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { normalizeJewellerySpelling, normalizeStarryBrand } from '@/lib/brand';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';
import {
  isStorefrontJewelryCategorySlug,
  STOREFRONT_JEWELRY_GENDERS,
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
    name: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.name))),
    tagline: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.tagline))),
    audience: (doc.audience as CategoryInfo['audience']) ?? 'Women',
    parentCategorySlug: parentSlug,
    parentCategory: parentMeta
      ? { slug: parentMeta.slug, name: parentMeta.name }
      : undefined,
    image: typeof doc.image === 'string' ? normalizeStarryBrand(doc.image).trim() : '',
    imagePublicId: String(doc.imagePublicId ?? extractCloudinaryPublicId(String(doc.image ?? ''))),
    imagePosition: (doc.imagePosition as string | undefined) ?? 'center center',
    subcategories: Array.isArray(doc.subcategories)
      ? doc.subcategories.map((subcategory) =>
          normalizeJewellerySpelling(normalizeStarryBrand(String(subcategory)))
        )
      : [],
    showInMenu: doc.showInMenu !== false,
    menuOrder: Number(doc.menuOrder ?? 100),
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
    ? await CategoryModel.find({}).sort({ menuOrder: 1, createdAt: 1 }).lean()
    : await CategoryModel.find({
        isActive: true,
      audience: { $in: ['Women', 'Men'] },
      })
        .sort({ menuOrder: 1, createdAt: 1 })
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
        $or: [
          {
            gender: { $in: ['Women', 'Girls'] },
            categorySlug: {
              $in: docs
                .filter((category) => category.audience === 'Women')
                .map((category) => category.slug),
            },
          },
          {
            gender: 'Men',
            categorySlug: {
              $in: docs
                .filter((category) => category.audience === 'Men')
                .map((category) => category.slug),
            },
          },
          {
            gender: 'Unisex',
            categorySlug: {
              $in: docs
                .filter(
                  (category) =>
                    category.audience === 'Women' || category.audience === 'Men'
                )
                .map((category) => category.slug),
            },
          },
        ],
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

  if (!isMongoConfigured()) {
    if (!isStorefrontJewelryCategorySlug(normalized)) return null;
    const cat = CATEGORIES.find((c) => c.slug === normalized);
    return cat ? { ...cat, id: cat.slug, isActive: true } : null;
  }

  await connectDB();
  const doc = await CategoryModel.findOne({
    slug: normalized,
    isActive: true,
    audience: { $in: ['Women', 'Men'] },
  }).lean();
  if (doc) {
    return mapCategoryDoc(doc);
  }
  const fallback = CATEGORIES.find((c) => c.slug === normalized);
  return (await CategoryModel.estimatedDocumentCount()) === 0 &&
    isStorefrontJewelryCategorySlug(normalized) &&
    fallback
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
  showInMenu?: boolean;
  menuOrder?: number;
}): Promise<CategoryInfo> {
  await connectDB();
  const image = input.image.trim();
  if ((input.isActive ?? true) && !image) {
    throw new Error('An image is required before activating a category.');
  }
  const slug = slugify(input.slug?.trim() || input.name);

  const existing = await CategoryModel.findOne({
    $or: [{ slug }, { name: { $regex: `^${escapeRegex(input.name)}$`, $options: 'i' } }],
  }).lean();

  if (existing) {
    throw new Error('A category with this name or slug already exists.');
  }

  const highestMenuOrder = await CategoryModel.findOne()
    .sort({ menuOrder: -1 })
    .select('menuOrder')
    .lean();
  const doc = await CategoryModel.create({
    name: input.name,
    slug,
    tagline: input.tagline,
    audience: input.audience,
    image,
    imagePublicId: extractCloudinaryPublicId(image),
    imagePosition: input.imagePosition || 'center center',
    parentCategorySlug: input.parentCategorySlug || null,
    subcategories: input.subcategories?.length ? input.subcategories : [],
    showInMenu: input.showInMenu ?? true,
    menuOrder: input.menuOrder ?? Number(highestMenuOrder?.menuOrder ?? 0) + 1,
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
    showInMenu?: boolean;
    menuOrder?: number;
  }>
): Promise<CategoryInfo | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const previous = await CategoryModel.findById(id).select('slug image isActive').lean();
  if (!previous) return null;

  const nextImage = input.image ?? previous.image;
  const nextIsActive = input.isActive ?? previous.isActive;
  if (nextIsActive && (typeof nextImage !== 'string' || !nextImage.trim())) {
    throw new Error('An image is required before activating a category.');
  }

  const updates: Record<string, unknown> = {};
  if (input.name !== undefined) updates.name = input.name;
  if (input.slug !== undefined) updates.slug = slugify(input.slug);
  if (input.tagline !== undefined) updates.tagline = input.tagline;
  if (input.audience !== undefined) updates.audience = input.audience;
  if (input.image !== undefined) updates.image = input.image;
  if (input.image !== undefined) {
    updates.imagePublicId = extractCloudinaryPublicId(input.image);
  }
  if (input.imagePosition !== undefined) updates.imagePosition = input.imagePosition;
  if (input.parentCategorySlug !== undefined) updates.parentCategorySlug = input.parentCategorySlug;
  if (input.isActive !== undefined) updates.isActive = input.isActive;
  if (input.subcategories !== undefined) updates.subcategories = input.subcategories;
  if (input.showInMenu !== undefined) updates.showInMenu = input.showInMenu;
  if (input.menuOrder !== undefined) updates.menuOrder = input.menuOrder;

  const updated = await CategoryModel.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).lean();

  if (updated && (updated.slug !== previous.slug || input.name !== undefined)) {
    await Promise.all([
      ProductModel.updateMany(
        { $or: [{ category: id }, { categorySlug: previous.slug }] },
        { $set: { categorySlug: updated.slug, categoryLabel: updated.name } }
      ),
      ...(updated.slug !== previous.slug
        ? [
            CategoryModel.updateMany(
              { parentCategorySlug: previous.slug },
              { $set: { parentCategorySlug: updated.slug } }
            ),
            ProductModel.updateMany(
              { secondaryCategories: previous.slug },
              { $set: { 'secondaryCategories.$[matched]': updated.slug } },
              { arrayFilters: [{ matched: previous.slug }] }
            ),
          ]
        : []),
    ]);
  }

  return updated ? mapCategoryDoc(updated) : null;
}

export async function deleteCategory(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;

  const category = await CategoryModel.findById(id).select('slug').lean();
  if (!category) return false;
  const linkedProducts = await ProductModel.countDocuments({
    $or: [{ category: id }, { categorySlug: category.slug }],
  });
  if (linkedProducts > 0) {
    throw new Error(
      `Cannot delete category while ${linkedProducts} product(s) are assigned to it.`
    );
  }

  const deleted = await CategoryModel.findByIdAndDelete(id);
  return Boolean(deleted);
}

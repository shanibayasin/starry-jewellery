import mongoose from 'mongoose';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { normalizeJewellerySpelling, normalizeStarryBrand } from '@/lib/brand';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';
import { slugify } from '@/lib/validators';
import { normalizeCategoryOrder } from '@/lib/categoryOrder';
import { CategoryModel, type ICategory } from '@/models/Category';
import { OrderModel } from '@/models/Order';
import { ProductModel } from '@/models/Product';
import { ReviewModel } from '@/models/Review';
import type { CategoryInfo } from '@/types/store';

type CategoryDocument = ICategory | (Record<string, unknown> & { _id: unknown });

function getLegacyParentValue(category: CategoryDocument): string {
  const legacyParent = (category as Record<string, unknown>).parentCategory;
  return legacyParent && typeof legacyParent === 'object'
    ? String(
        (legacyParent as Record<string, unknown>).slug ??
          (legacyParent as Record<string, unknown>).name ??
          ''
      )
    : String(legacyParent ?? '');
}

export function mapCategoryDoc(
  doc: CategoryDocument,
  productCount = 0,
  knownCategories: CategoryDocument[] = []
): CategoryInfo {
  const parentId = doc.parentId == null ? null : String(doc.parentId);
  const parentSlug = (doc.parentCategorySlug as string | null | undefined) ?? null;
  const legacyParentValue = getLegacyParentValue(doc);
  const parentDoc = knownCategories.find(
    (category) =>
      (parentId && String(category._id) === parentId) ||
      (parentSlug && String(category.slug) === parentSlug) ||
      (legacyParentValue &&
        (String(category.slug) === legacyParentValue ||
          slugify(String(category.name)) === slugify(legacyParentValue)))
  );
  const description = String(doc.description ?? doc.tagline ?? '');
  const tagline = String(doc.tagline ?? description);

  return {
    id: String(doc._id),
    slug: String(doc.slug),
    name: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.name))),
    description: normalizeJewellerySpelling(normalizeStarryBrand(description)),
    tagline: normalizeJewellerySpelling(normalizeStarryBrand(tagline)),
    audience: (doc.audience as CategoryInfo['audience']) ?? 'Women',
    parentId,
    parentCategorySlug: parentSlug,
    parentCategory: parentDoc
      ? {
          slug: String(parentDoc.slug),
          name: normalizeJewellerySpelling(normalizeStarryBrand(String(parentDoc.name))),
        }
      : undefined,
    image: typeof doc.image === 'string' ? normalizeStarryBrand(doc.image).trim() : '',
    imagePublicId: String(doc.imagePublicId ?? extractCloudinaryPublicId(String(doc.image ?? ''))),
    imagePosition: (doc.imagePosition as string | undefined) ?? 'center center',
    subcategories: Array.isArray(doc.subcategories)
      ? doc.subcategories.map((subcategory) =>
          normalizeJewellerySpelling(normalizeStarryBrand(String(subcategory)))
        )
      : [],
    sortOrder: Number(doc.sortOrder ?? doc.menuOrder ?? 100),
    showOnHomepage: doc.showOnHomepage === true,
    showInMenu: doc.showInMenu !== false,
    menuOrder: Number(doc.menuOrder ?? 100),
    isActive: doc.isActive !== false,
    productCount,
    childCategoryCount: knownCategories.filter(
      (category) => {
        const parentName = getLegacyParentValue(category);
        return (
          String(category.parentId ?? '') === String(doc._id) ||
          String(category.parentCategorySlug ?? '') === String(doc.slug) ||
          (parentName !== '' &&
            (parentName === String(doc.slug) ||
              slugify(parentName) === slugify(String(doc.name))))
        );
      }
    ).length,
    seoTitle: String(doc.seoTitle ?? ''),
    seoDescription: String(doc.seoDescription ?? ''),
  };
}

async function hasDuplicateActiveCategoryImage(
  image: string,
  excludeId?: string
): Promise<boolean> {
  const publicId = extractCloudinaryPublicId(image);
  const categories = await CategoryModel.find({
    isActive: true,
    ...(excludeId ? { _id: { $ne: excludeId } } : {}),
  })
    .select('image imagePublicId')
    .lean();

  return categories.some(
    (category) =>
      category.image === image ||
      Boolean(
        publicId &&
          (category.imagePublicId === publicId ||
            extractCloudinaryPublicId(String(category.image ?? '')) === publicId)
      )
  );
}

export async function normalizeCategorySortOrder(
  preferredId?: string,
  targetOrder?: number
): Promise<void> {
  const categories = await CategoryModel.find({})
    .select('_id sortOrder menuOrder createdAt')
    .lean();
  const ordered = normalizeCategoryOrder(categories, preferredId, targetOrder);
  const updates = ordered.filter(
    ({ category, sortOrder }) => category.sortOrder !== sortOrder
  );
  if (!updates.length) return;

  await CategoryModel.bulkWrite(
    updates.map(({ category, sortOrder }) => ({
      updateOne: {
        filter: { _id: category._id },
        update: { $set: { sortOrder } },
      },
    }))
  );
}

export async function listCategories(options?: {
  includeInactive?: boolean;
}): Promise<{ categories: CategoryInfo[]; source: 'mongodb' | 'static' }> {
  if (!isMongoConfigured()) {
    return { categories: [], source: 'static' };
  }

  await connectDB();
  if (options?.includeInactive) {
    await normalizeCategorySortOrder();
  }
  const docs = await CategoryModel.find(options?.includeInactive ? {} : { isActive: true })
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();
  const productCounts = docs.length
    ? await CategoryModel.aggregate<{ _id: mongoose.Types.ObjectId; count: number }>([
        { $match: { _id: { $in: docs.map((category) => category._id) } } },
        {
          $lookup: {
            from: ProductModel.collection.name,
            let: {
              categoryId: '$_id',
              categorySlug: '$slug',
              categoryName: '$name',
            },
            pipeline: [
              ...(options?.includeInactive ? [] : [{ $match: { isActive: true } }]),
              {
                $match: {
                  $expr: {
                    $or: [
                      { $eq: ['$category', '$$categoryId'] },
                      {
                        $eq: [
                          { $toString: '$category' },
                          { $toString: '$$categoryId' },
                        ],
                      },
                      { $eq: ['$category', '$$categorySlug'] },
                      { $eq: ['$category', '$$categoryName'] },
                      { $eq: ['$categorySlug', '$$categorySlug'] },
                      { $eq: ['$categoryLabel', '$$categoryName'] },
                      {
                        $in: [
                          '$$categorySlug',
                          { $ifNull: ['$secondaryCategories', []] },
                        ],
                      },
                      {
                        $in: [
                          '$$categoryName',
                          { $ifNull: ['$secondaryCategories', []] },
                        ],
                      },
                    ],
                  },
                },
              },
              { $count: 'count' },
            ],
            as: 'productCountResult',
          },
        },
        {
          $project: {
            _id: 1,
            count: {
              $ifNull: [{ $arrayElemAt: ['$productCountResult.count', 0] }, 0],
            },
          },
        },
      ])
    : [];

  const countMap = new Map(productCounts.map((count) => [String(count._id), count.count]));

  return {
    categories: docs.map((doc) =>
      mapCategoryDoc(doc, countMap.get(String(doc._id)) ?? 0, docs)
    ),
    source: 'mongodb',
  };
}

export async function getCategoryBySlug(slug: string): Promise<CategoryInfo | null> {
  const normalized = slug.toLowerCase().trim();
  if (!isMongoConfigured()) return null;

  await connectDB();
  const docs = await CategoryModel.find({ isActive: true }).lean();
  const doc = docs.find((category) => category.slug === normalized);
  if (!doc) return null;

  const descendants = new Set([String(doc._id)]);
  const descendantSlugs = new Set([doc.slug]);
  let expanded = true;
  while (expanded) {
    expanded = false;
    for (const candidate of docs) {
      if (descendants.has(String(candidate._id))) continue;
      if (
        (candidate.parentId && descendants.has(String(candidate.parentId))) ||
        (!candidate.parentId && candidate.parentCategorySlug && descendantSlugs.has(candidate.parentCategorySlug))
      ) {
        descendants.add(String(candidate._id));
        descendantSlugs.add(candidate.slug);
        expanded = true;
      }
    }
  }

  const [count] = await ProductModel.aggregate<{ count: number }>([
    {
      $match: {
        isActive: true,
        $or: [
          { categorySlug: { $in: [...descendantSlugs] } },
          { secondaryCategories: { $in: [...descendantSlugs] } },
        ],
      },
    },
    { $count: 'count' },
  ]);
  return mapCategoryDoc(doc, count?.count ?? 0, docs);
}

export async function createCategory(input: {
  name: string;
  slug?: string;
  description?: string;
  tagline?: string;
  audience?: 'Women' | 'Men' | 'Youth' | 'Curated';
  image: string;
  imagePosition?: string;
  parentId?: string | null;
  parentCategorySlug?: string | null;
  isActive?: boolean;
  subcategories?: string[];
  sortOrder?: number;
  showOnHomepage?: boolean;
  showInMenu?: boolean;
  menuOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
}): Promise<CategoryInfo> {
  await connectDB();
  const image = input.image.trim();
  if ((input.isActive ?? true) && !image) {
    throw new Error('An image is required before activating a category.');
  }
  if ((input.isActive ?? true) && await hasDuplicateActiveCategoryImage(image)) {
    throw new Error('Active categories must use different images.');
  }
  const slug = slugify(input.slug?.trim() || input.name);
  if (!slug) throw new Error('Category slug must contain letters or numbers.');
  const existing = await CategoryModel.findOne({ slug }).lean();
  if (existing) {
    throw new Error('A category with this slug already exists.');
  }
  const parent = input.parentId
    ? mongoose.Types.ObjectId.isValid(input.parentId)
      ? await CategoryModel.findById(input.parentId).select('_id slug').lean()
      : null
    : input.parentCategorySlug
      ? await CategoryModel.findOne({ slug: input.parentCategorySlug }).select('_id slug').lean()
      : null;
  if ((input.parentId || input.parentCategorySlug) && !parent) {
    throw new Error('Parent category was not found.');
  }

  await normalizeCategorySortOrder();
  const [highestMenuOrder, categoryCount] = await Promise.all([
    CategoryModel.findOne().sort({ menuOrder: -1 }).select('menuOrder').lean(),
    CategoryModel.countDocuments({}),
  ]);
  const description = input.description?.trim() || input.tagline?.trim() || '';
  const doc = await CategoryModel.create({
    name: input.name,
    slug,
    description,
    tagline: input.tagline?.trim() || description,
    audience: input.audience ?? 'Women',
    image,
    imagePublicId: extractCloudinaryPublicId(image),
    imagePosition: input.imagePosition || 'center center',
    parentId: parent?._id ?? null,
    parentCategorySlug: parent?.slug ?? null,
    subcategories: input.subcategories?.length ? input.subcategories : [],
    sortOrder: categoryCount + 1,
    showOnHomepage: input.showOnHomepage ?? false,
    showInMenu: input.showInMenu ?? true,
    menuOrder: input.menuOrder ?? Number(highestMenuOrder?.menuOrder ?? 0) + 1,
    isActive: input.isActive ?? true,
    seoTitle: input.seoTitle ?? '',
    seoDescription: input.seoDescription ?? '',
  });

  await normalizeCategorySortOrder(
    String(doc._id),
    input.sortOrder ?? categoryCount + 1
  );
  const categories = await CategoryModel.find({}).lean();
  const saved = categories.find((category) => String(category._id) === String(doc._id));
  return mapCategoryDoc(saved ?? doc, 0, categories);
}

export async function updateCategory(
  id: string,
  input: Partial<{
    name: string;
    slug: string;
    description: string;
    tagline: string;
    audience: 'Women' | 'Men' | 'Youth' | 'Curated';
    image: string;
    imagePosition: string;
    parentId: string | null;
    parentCategorySlug: string | null;
    isActive: boolean;
    subcategories: string[];
    sortOrder: number;
    showOnHomepage: boolean;
    showInMenu: boolean;
    menuOrder: number;
    seoTitle: string;
    seoDescription: string;
  }>
): Promise<CategoryInfo | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const previous = await CategoryModel.findById(id)
    .select('slug image isActive name')
    .lean();
  if (!previous) return null;

  const nextImage = input.image ?? previous.image;
  const nextIsActive = input.isActive ?? previous.isActive;
  if (nextIsActive && (typeof nextImage !== 'string' || !nextImage.trim())) {
    throw new Error('An image is required before activating a category.');
  }
  if (
    nextIsActive &&
    await hasDuplicateActiveCategoryImage(nextImage, id)
  ) {
    throw new Error('Active categories must use different images.');
  }

  const updates: Record<string, unknown> = {};
  const nextSlug = input.slug !== undefined
    ? slugify(input.slug)
    : input.name !== undefined
      ? slugify(input.name)
      : previous.slug;
  if (!nextSlug) throw new Error('Category slug must contain letters or numbers.');
  if (nextSlug !== previous.slug && await CategoryModel.exists({ slug: nextSlug, _id: { $ne: id } })) {
    throw new Error('A category with this slug already exists.');
  }

  if (input.name !== undefined) updates.name = input.name;
  if (nextSlug !== previous.slug) updates.slug = nextSlug;
  if (input.description !== undefined) {
    updates.description = input.description;
    updates.tagline = input.description;
  } else if (input.tagline !== undefined) {
    updates.tagline = input.tagline;
    updates.description = input.tagline;
  }
  if (input.audience !== undefined) updates.audience = input.audience;
  if (input.image !== undefined) {
    updates.image = input.image;
    updates.imagePublicId = extractCloudinaryPublicId(input.image);
  }
  if (input.imagePosition !== undefined) updates.imagePosition = input.imagePosition;
  if (input.parentId !== undefined || input.parentCategorySlug !== undefined) {
    const parent =
      input.parentId
        ? mongoose.Types.ObjectId.isValid(input.parentId)
          ? await CategoryModel.findById(input.parentId).select('_id slug').lean()
          : null
        : input.parentCategorySlug
          ? await CategoryModel.findOne({ slug: input.parentCategorySlug }).select('_id slug').lean()
          : null;
    if ((input.parentId || input.parentCategorySlug) && !parent) {
      throw new Error('Parent category was not found.');
    }
    if (parent && String(parent._id) === id) {
      throw new Error('A category cannot be its own parent.');
    }
    updates.parentId = parent?._id ?? null;
    updates.parentCategorySlug = parent?.slug ?? null;
  }
  if (input.isActive !== undefined) updates.isActive = input.isActive;
  if (input.subcategories !== undefined) updates.subcategories = input.subcategories;
  if (input.sortOrder !== undefined) updates.sortOrder = input.sortOrder;
  if (input.showOnHomepage !== undefined) updates.showOnHomepage = input.showOnHomepage;
  if (input.showInMenu !== undefined) updates.showInMenu = input.showInMenu;
  if (input.menuOrder !== undefined) updates.menuOrder = input.menuOrder;
  if (input.seoTitle !== undefined) updates.seoTitle = input.seoTitle;
  if (input.seoDescription !== undefined) updates.seoDescription = input.seoDescription;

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

  if (!updated) return null;
  if (input.sortOrder !== undefined) {
    await normalizeCategorySortOrder(id, input.sortOrder);
  }
  const [saved, categories] = await Promise.all([
    CategoryModel.findById(id).lean(),
    CategoryModel.find({}).lean(),
  ]);
  return saved ? mapCategoryDoc(saved, 0, categories) : null;
}

export async function deleteCategory(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;

  const category = await CategoryModel.findById(id).select('slug name').lean();
  if (!category) return false;
  const escapedName = category.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const [linkedProducts, childCategories] = await Promise.all([
    ProductModel.collection
      .find(
        {
          $or: [
            { category: category._id },
            { category: id },
            { category: category.slug },
            { category: { $regex: `^${escapedName}$`, $options: 'i' } },
            { categoryLabel: { $regex: `^${escapedName}$`, $options: 'i' } },
            { categorySlug: category.slug },
            { categorySlug: { $regex: `^${escapedName}$`, $options: 'i' } },
            { secondaryCategories: category.slug },
            { secondaryCategories: { $regex: `^${escapedName}$`, $options: 'i' } },
          ],
        },
        { projection: { _id: 1, isActive: 1 } }
      )
      .toArray(),
    CategoryModel.collection.countDocuments({
      _id: { $ne: category._id },
      $or: [
        { parentId: category._id },
        { parentId: id },
        { parentCategorySlug: category.slug },
        { parentCategorySlug: { $regex: `^${escapedName}$`, $options: 'i' } },
        { parentCategory: { $regex: `^${escapedName}$`, $options: 'i' } },
      ],
    }),
  ]);
  const activeProducts = linkedProducts.filter((product) => product.isActive !== false);
  if (activeProducts.length > 0) {
    throw new Error(
      `Cannot delete: ${activeProducts.length} product${activeProducts.length === 1 ? '' : 's'} still use this category. Reassign them first.`
    );
  }
  if (childCategories > 0) {
    throw new Error(
      `Cannot delete: ${childCategories} child categor${childCategories === 1 ? 'y' : 'ies'} still use this category. Remove or reassign them first.`
    );
  }

  const inactiveProductIds = linkedProducts.map((product) => product._id);
  if (inactiveProductIds.length > 0) {
    const [orderReferences, reviewReferences] = await Promise.all([
      OrderModel.countDocuments({ 'items.product': { $in: inactiveProductIds } }),
      ReviewModel.countDocuments({ product: { $in: inactiveProductIds } }),
    ]);
    if (orderReferences > 0 || reviewReferences > 0) {
      throw new Error(
        `Cannot delete: inactive products in this category have ${orderReferences} order and ${reviewReferences} review reference(s). Preserve that history first.`
      );
    }

    await ProductModel.collection.deleteMany({ _id: { $in: inactiveProductIds } });
  }

  const deleted = await CategoryModel.findByIdAndDelete(category._id);
  if (!deleted) return false;
  await normalizeCategorySortOrder();
  return true;
}

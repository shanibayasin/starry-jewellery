import mongoose from 'mongoose';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { normalizeJewellerySpelling, normalizeStarryBrand } from '@/lib/brand';
import { extractCloudinaryPublicId, getCloudinaryImageUrl } from '@/lib/cloudinaryImage';
import { escapeRegex, isCategoryCloudinaryImageUrl, slugify } from '@/lib/validators';
import { normalizeCategoryOrder } from '@/lib/categoryOrder';
import { wouldCreateCategoryCycle } from '@/lib/categoryTree';
import { CategoryModel, type ICategory } from '@/models/Category';
import { ProductModel } from '@/models/Product';
import { deleteCloudinaryImage } from '@/lib/cloudinary';
import { hasCloudinaryImageReferences } from '@/services/cloudinaryImageReferences';
import { MAX_CATEGORY_CHILDREN } from '@/types/category';
import type { CategoryInfo } from '@/types/store';
import { isBridalCategoryRecord } from '@/lib/bridalCatalog';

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
  knownCategories: CategoryDocument[] = [],
  activeProductCount = productCount
): CategoryInfo {
  const parentId = doc.parentId == null ? null : String(doc.parentId);
  const legacyParentSlug = (doc.parentCategorySlug as string | null | undefined) ?? null;
  const legacyParentValue = getLegacyParentValue(doc);
  const parentDoc = knownCategories.find(
    (category) =>
      (parentId && String(category._id) === parentId) ||
      (legacyParentSlug && String(category.slug) === legacyParentSlug) ||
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
    parentCategorySlug: parentDoc ? String(parentDoc.slug) : null,
    parentCategory: parentDoc
      ? {
          slug: String(parentDoc.slug),
          name: normalizeJewellerySpelling(normalizeStarryBrand(String(parentDoc.name))),
        }
      : undefined,
    image: typeof doc.image === 'string'
      ? getCloudinaryImageUrl(normalizeStarryBrand(doc.image).trim())
      : '',
    imagePublicId: String(doc.imagePublicId ?? extractCloudinaryPublicId(String(doc.image ?? ''))),
    imagePosition: (doc.imagePosition as string | undefined) ?? 'center center',
    isBridalCategory: isBridalCategoryRecord(doc),
    isJewelleryStyle: doc.isJewelleryStyle === true,
    subcategories: [
      ...new Map(
        knownCategories
          .filter((category) => String(category.parentId ?? '') === String(doc._id))
          .map((category) => {
            const name = normalizeJewellerySpelling(
              normalizeStarryBrand(String(category.name))
            ).trim();
            return [name.toLowerCase(), name] as const;
          })
          .filter(([key, name]) => Boolean(key) && name.length <= 80)
      ).values(),
    ].slice(0, MAX_CATEGORY_CHILDREN),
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
    activeProductCount,
    updatedAt: doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : new Date(0).toISOString(),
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
  targetOrder?: number,
  scope?: 'general' | 'bridal'
): Promise<void> {
  const scopeFilter =
    scope === 'bridal'
      ? {
          $or: [
            { isBridalCategory: true },
            { slug: /^bridal(?:-|$)/i },
            { slug: 'complete-bridal-sets' },
          ],
        }
      : scope === 'general'
        ? {
            $and: [
              { isBridalCategory: { $ne: true } },
              { slug: { $not: /^bridal(?:-|$)/i } },
              { slug: { $ne: 'complete-bridal-sets' } },
            ],
          }
        : {};
  const categories = await CategoryModel.find(scopeFilter)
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
    })),
    { timestamps: false }
  );
}

async function migrateLegacyCategoryFields(): Promise<void> {
  type LegacyCategoryDocument = {
    _id: unknown;
    name?: string;
    slug?: string;
    parentId?: unknown;
    parentCategory?: unknown;
    parentCategorySlug?: unknown;
    displayOrder?: unknown;
    sortOrder?: number;
  };
  const categories = (await CategoryModel.collection.find({}).toArray()) as unknown as
    LegacyCategoryDocument[];
  const updates = categories.flatMap((category) => {
    const raw = category as typeof category & Record<string, unknown>;
    const update: { $set?: Record<string, unknown>; $unset?: Record<string, ''> } = {};
    const legacyParent = getLegacyParentValue(raw);
    if (!category.parentId && legacyParent) {
      const parent = categories.find(
        (candidate) =>
          candidate.slug?.toLowerCase() === legacyParent.toLowerCase() ||
          candidate.name?.toLowerCase() === legacyParent.toLowerCase() ||
          slugify(candidate.name ?? '') === slugify(legacyParent)
      );
      if (parent) update.$set = { parentId: parent._id };
    }

    const displayOrder = raw.displayOrder;
    if (typeof displayOrder === 'number' && !Number.isFinite(category.sortOrder)) {
      update.$set = { ...update.$set, sortOrder: displayOrder };
    }

    const unset: Record<string, ''> = {};
    for (const field of ['parentCategory', 'parentCategorySlug', 'subcategories', 'displayOrder']) {
      if (field in raw) unset[field] = '';
    }
    if (Object.keys(unset).length) update.$unset = unset;
    return Object.keys(update).length
      ? [{ updateOne: { filter: { _id: category._id }, update } }]
      : [];
  });

  if (updates.length) {
    await Promise.all(
      updates.map(async ({ updateOne }) => {
        if (!mongoose.Types.ObjectId.isValid(String(updateOne.filter._id))) return;
        await CategoryModel.updateOne(
          { _id: new mongoose.Types.ObjectId(String(updateOne.filter._id)) },
          updateOne.update
        );
      })
    );
  }
}

export async function listCategories(options?: {
  includeInactive?: boolean;
  scope?: 'general' | 'bridal' | 'all';
}): Promise<{ categories: CategoryInfo[]; source: 'mongodb' | 'static' }> {
  if (!isMongoConfigured()) {
    return { categories: [], source: 'static' };
  }

  await connectDB();
  await migrateLegacyCategoryFields();
  if (options?.includeInactive && options.scope !== 'bridal') {
    await normalizeCategorySortOrder(
      undefined,
      undefined,
      options.scope === 'general' ? 'general' : undefined
    );
  }
  const scopeFilter =
    options?.scope === 'bridal'
      ? {
          $or: [
            { isBridalCategory: true },
            { slug: /^bridal(?:-|$)/i },
            { slug: 'complete-bridal-sets' },
          ],
        }
      : options?.scope === 'general'
        ? {
            $and: [
              { isBridalCategory: { $ne: true } },
              { slug: { $not: /^bridal(?:-|$)/i } },
              { slug: { $ne: 'complete-bridal-sets' } },
            ],
          }
        : {};
  const docs = await CategoryModel.find({
    ...(options?.includeInactive ? {} : { isActive: true }),
    ...scopeFilter,
  })
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();
  const productCounts = docs.length
    ? await CategoryModel.aggregate<{
        _id: mongoose.Types.ObjectId;
        count: number;
        activeCount: number;
      }>([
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
                      {
                        $in: [
                          '$$categorySlug',
                          { $ifNull: ['$bridalStyles', []] },
                        ],
                      },
                    ],
                  },
                },
              },
              {
                $group: {
                  _id: null,
                  count: { $sum: 1 },
                  activeCount: {
                    $sum: { $cond: [{ $ne: ['$isActive', false] }, 1, 0] },
                  },
                },
              },
            ],
            as: 'productCountResult',
          },
        },
        {
          $project: {
            _id: 1,
            count: {
              $ifNull: [
                {
                  $arrayElemAt: [
                    options?.includeInactive
                      ? '$productCountResult.count'
                      : '$productCountResult.activeCount',
                    0,
                  ],
                },
                0,
              ],
            },
            activeCount: {
              $ifNull: [{ $arrayElemAt: ['$productCountResult.activeCount', 0] }, 0],
            },
          },
        },
      ])
    : [];

  const countMap = new Map(
    productCounts.map((count) => [
      String(count._id),
      { count: count.count, activeCount: count.activeCount },
    ])
  );

  return {
    categories: docs.map((doc) =>
      mapCategoryDoc(
        doc,
        countMap.get(String(doc._id))?.count ?? 0,
        docs,
        countMap.get(String(doc._id))?.activeCount ?? 0
      )
    ),
    source: 'mongodb',
  };
}

export async function getCategoryBySlug(slug: string): Promise<CategoryInfo | null> {
  const normalized = slug.toLowerCase().trim();
  if (!isMongoConfigured()) return null;

  await connectDB();
  await migrateLegacyCategoryFields();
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

export class CategoryConflictError extends Error {
  readonly status = 409;

  constructor(message: string) {
    super(message);
    this.name = 'CategoryConflictError';
  }
}

export class CategoryImageCleanupError extends Error {
  readonly status = 502;

  constructor(message: string) {
    super(message);
    this.name = 'CategoryImageCleanupError';
  }
}

type CategoryMutationFields = {
  name: string;
  slug?: string;
  description: string;
  audience?: CategoryInfo['audience'];
  image: string;
  imagePosition?: string;
  isBridalCategory?: boolean;
  isJewelleryStyle?: boolean;
  parentId?: string | null;
  isActive?: boolean;
  sortOrder?: number;
  showOnHomepage?: boolean;
  showInMenu?: boolean;
  menuOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
};

async function assertCategoryUnique(name: string, slug: string, excludeId?: string) {
  const duplicate = await CategoryModel.findOne({
    _id: excludeId ? { $ne: excludeId } : { $exists: true },
    $or: [
      { name: { $regex: `^${escapeRegex(name)}$`, $options: 'i' } },
      { slug: { $regex: `^${escapeRegex(slug)}$`, $options: 'i' } },
    ],
  })
    .select('name slug')
    .lean();

  if (!duplicate) return;
  if (duplicate.name.toLowerCase() === name.toLowerCase()) {
    throw new CategoryConflictError('A category with this name already exists.');
  }
  throw new CategoryConflictError('A category with this slug already exists.');
}

async function assertCategoryParent(
  parentId: string | null | undefined,
  categoryId: string,
  allowSameParent = false
): Promise<mongoose.Types.ObjectId | null> {
  if (!parentId) return null;
  if (!mongoose.Types.ObjectId.isValid(parentId)) {
    throw new Error('Parent category was not found.');
  }

  const parent = await CategoryModel.findById(parentId).select('_id').lean();
  if (!parent) throw new Error('Parent category was not found.');

  const tree = await CategoryModel.find({})
    .select('_id parentId')
    .lean();
  const nodes = tree.map((category) => ({
    id: String(category._id),
    parentId: category.parentId ? String(category.parentId) : null,
  }));
  if (wouldCreateCategoryCycle(nodes, categoryId, String(parent._id))) {
    throw new Error('A category cannot be its own parent or a descendant of itself.');
  }

  if (!allowSameParent) {
    const childCount = await CategoryModel.countDocuments({ parentId: parent._id });
    if (childCount >= MAX_CATEGORY_CHILDREN) {
      throw new Error(`A category can have at most ${MAX_CATEGORY_CHILDREN} child categories.`);
    }
  }
  return parent._id;
}

async function deleteUnreferencedCategoryImage(publicId: string) {
  if (!publicId) return;
  if (await hasCloudinaryImageReferences(publicId)) return;
  if (!(await deleteCloudinaryImage(publicId))) {
    throw new CategoryImageCleanupError(
      'Category was saved, but its previous Cloudinary image could not be deleted.'
    );
  }
}

export async function createCategory(input: CategoryMutationFields): Promise<CategoryInfo> {
  await connectDB();
  await migrateLegacyCategoryFields();

  const name = input.name.trim();
  const description = input.description.trim();
  const image = input.image.trim();
  const isActive = input.isActive ?? true;
  const isJewelleryStyle = input.isJewelleryStyle === true;
  const slug = slugify(input.slug ?? name);
  if (!slug) throw new Error('Category slug must contain letters or numbers.');
  if (description.length < 20 || description.length > 500) {
    throw new Error('Category description must be between 20 and 500 characters.');
  }
  if (isActive && !isJewelleryStyle && !image) {
    throw new Error('An image is required before activating a category.');
  }
  if (image && !isCategoryCloudinaryImageUrl(image)) {
    throw new Error('Category image must be hosted in this store’s Cloudinary account.');
  }

  await assertCategoryUnique(name, slug);
  if (isActive && image && (await hasDuplicateActiveCategoryImage(image))) {
    throw new CategoryConflictError('Active categories must use different images.');
  }
  const parentId = await assertCategoryParent(input.parentId, '');

  if (input.isBridalCategory !== true) {
    await normalizeCategorySortOrder(undefined, undefined, 'general');
  }
  const [highestMenuOrder, categoryCount] = await Promise.all([
    CategoryModel.findOne().sort({ menuOrder: -1 }).select('menuOrder').lean(),
    CategoryModel.countDocuments(
      input.isBridalCategory === true ? { isBridalCategory: true } : {}
    ),
  ]);
  const doc = await CategoryModel.create({
    name,
    slug,
    description,
    audience: input.audience ?? 'Women',
    image,
    imagePublicId: extractCloudinaryPublicId(image),
    imagePosition: input.imagePosition || 'center center',
    isBridalCategory: input.isBridalCategory === true,
    isJewelleryStyle,
    parentId,
    sortOrder: categoryCount + 1,
    showOnHomepage: isActive && input.showOnHomepage === true,
    showInMenu: input.showInMenu ?? true,
    menuOrder: input.menuOrder ?? Number(highestMenuOrder?.menuOrder ?? 0) + 1,
    isActive,
    seoTitle: input.seoTitle ?? '',
    seoDescription: input.seoDescription ?? '',
  });

  if (input.isBridalCategory !== true) {
    await normalizeCategorySortOrder(undefined, undefined, 'general');
  }
  const categories = await CategoryModel.find({}).lean();
  const saved = categories.find((category) => String(category._id) === String(doc._id));
  return mapCategoryDoc(saved ?? doc, 0, categories, 0);
}

export async function updateCategory(
  id: string,
  input: Partial<CategoryMutationFields> & { expectedUpdatedAt: string }
): Promise<CategoryInfo | null> {
  await connectDB();
  await migrateLegacyCategoryFields();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;

  const previous = await CategoryModel.findById(id).lean();
  if (!previous) return null;
  if (
    !previous.updatedAt ||
    new Date(input.expectedUpdatedAt).getTime() !== new Date(previous.updatedAt).getTime()
  ) {
    throw new CategoryConflictError('This category was changed by someone else. Reload and try again.');
  }

  const name = (input.name ?? previous.name).trim();
  const slug = slugify(input.slug ?? input.name ?? previous.slug);
  const description = (input.description ?? previous.description).trim();
  const image = (input.image ?? previous.image).trim();
  const isActive = input.isActive ?? previous.isActive;
  const isJewelleryStyle = input.isJewelleryStyle ?? (previous.isJewelleryStyle === true);
  const parentId = input.parentId !== undefined
    ? await assertCategoryParent(input.parentId, id, true)
    : previous.parentId ?? null;

  if (!slug) throw new Error('Category slug must contain letters or numbers.');
  if (name.length < 2 || name.length > 80) throw new Error('Category name must be between 2 and 80 characters.');
  if (description.length < 20 || description.length > 500) {
    throw new Error('Category description must be between 20 and 500 characters.');
  }
  if (isActive && !isJewelleryStyle && !image) {
    throw new Error('An image is required before activating a category.');
  }
  if (image && !isCategoryCloudinaryImageUrl(image)) {
    throw new Error('Category image must be hosted in this store’s Cloudinary account.');
  }

  await assertCategoryUnique(name, slug, id);
  if (isActive && image && await hasDuplicateActiveCategoryImage(image, id)) {
    throw new CategoryConflictError('Active categories must use different images.');
  }
  if (
    input.parentId !== undefined &&
    parentId &&
    String(parentId) !== String(previous.parentId ?? '')
  ) {
    const childCount = await CategoryModel.countDocuments({
      parentId,
      _id: { $ne: id },
    });
    if (childCount >= MAX_CATEGORY_CHILDREN) {
      throw new Error(`A category can have at most ${MAX_CATEGORY_CHILDREN} child categories.`);
    }
  }

  const updates: Record<string, unknown> = {
    name,
    slug,
    description,
    parentId,
    isActive,
    showOnHomepage: isActive
      ? input.showOnHomepage ?? previous.showOnHomepage
      : false,
  };
  if (input.audience !== undefined) updates.audience = input.audience;
  if (input.image !== undefined) {
    updates.image = image;
    updates.imagePublicId = extractCloudinaryPublicId(image);
  }
  if (input.imagePosition !== undefined) updates.imagePosition = input.imagePosition;
  if (input.isBridalCategory !== undefined) updates.isBridalCategory = input.isBridalCategory;
  if (input.isJewelleryStyle !== undefined) updates.isJewelleryStyle = input.isJewelleryStyle;
  if (input.sortOrder !== undefined) updates.sortOrder = input.sortOrder;
  if (input.showInMenu !== undefined) updates.showInMenu = input.showInMenu;
  if (input.menuOrder !== undefined) updates.menuOrder = input.menuOrder;
  if (input.seoTitle !== undefined) updates.seoTitle = input.seoTitle;
  if (input.seoDescription !== undefined) updates.seoDescription = input.seoDescription;

  const updated = await CategoryModel.findOneAndUpdate(
    { _id: id, updatedAt: previous.updatedAt },
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();
  if (!updated) {
    throw new CategoryConflictError('This category was changed by someone else. Reload and try again.');
  }

  if (updated.slug !== previous.slug || updated.name !== previous.name) {
    await ProductModel.updateMany(
      {
        $or: [
          { category: id },
          { category: previous.slug },
          { categorySlug: previous.slug },
        ],
      },
      { $set: { categorySlug: updated.slug, categoryLabel: updated.name } }
    );
    if (updated.slug !== previous.slug) {
      await ProductModel.updateMany(
        { secondaryCategories: previous.slug },
        { $set: { 'secondaryCategories.$[matched]': updated.slug } },
        { arrayFilters: [{ matched: previous.slug }] }
      );
      await ProductModel.updateMany(
        { bridalStyles: previous.slug },
        { $set: { 'bridalStyles.$[matched]': updated.slug } },
        { arrayFilters: [{ matched: previous.slug }] }
      );
    }
  }

  if (input.sortOrder !== undefined) {
    await normalizeCategorySortOrder(
      id,
      input.sortOrder,
      isBridalCategoryRecord(updated) ? 'bridal' : 'general'
    );
  }
  const oldPublicId = String(
    previous.imagePublicId ?? extractCloudinaryPublicId(String(previous.image ?? ''))
  );
  const newPublicId = extractCloudinaryPublicId(image);
  if (oldPublicId && oldPublicId !== newPublicId) {
    await deleteUnreferencedCategoryImage(oldPublicId);
  }

  const result = await listCategories({
    includeInactive: true,
    scope: isBridalCategoryRecord(updated) ? 'bridal' : 'general',
  });
  return result.categories.find((category) => category.id === id) ?? null;
}

export async function deleteCategory(id: string): Promise<boolean> {
  await connectDB();
  await migrateLegacyCategoryFields();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;

  const category = await CategoryModel.findById(id)
    .select('slug name image imagePublicId isBridalCategory isJewelleryStyle')
    .lean();
  if (!category) return false;

  const escapedName = escapeRegex(category.name);
  const [productCount, childCount] = await Promise.all([
    ProductModel.collection.countDocuments({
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
        ...(category.isJewelleryStyle ? [{ bridalStyles: category.slug }] : []),
      ],
    }),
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

  if (productCount > 0 || childCount > 0) {
    throw new Error(
      `Cannot delete this category because it has ${productCount} product(s) and ${childCount} child categor${childCount === 1 ? 'y' : 'ies'}. Pehle products/child categories dusri category mein move karein.`
    );
  }

  const publicId = String(
    category.imagePublicId ?? extractCloudinaryPublicId(String(category.image ?? ''))
  );
  const deleted = await CategoryModel.findByIdAndDelete(category._id);
  if (!deleted) return false;
  await normalizeCategorySortOrder(
    undefined,
    undefined,
    isBridalCategoryRecord(category) ? 'bridal' : 'general'
  );
  await deleteUnreferencedCategoryImage(publicId);
  return true;
}

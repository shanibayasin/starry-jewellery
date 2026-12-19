import mongoose from 'mongoose';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';
import { deleteCloudinaryImage } from '@/lib/cloudinary';
import { CATEGORIES, PRODUCTS, getDiscountPercent } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { normalizeJewellerySpelling, normalizeStarryBrand } from '@/lib/brand';
import {
  getActiveStorefrontJewelryCategorySlugs,
  isCategoryAudienceCompatible,
  matchesStorefrontGenderFilter,
  isStorefrontJewelryProduct,
  STOREFRONT_JEWELRY_GENDERS,
} from '@/lib/catalogRules';
import {
  escapeRegex,
  isPrimaryCloudinaryImageUrl,
  slugify,
} from '@/lib/validators';
import { isActiveNewArrival, sortNewArrivalsByCreatedAt } from '@/lib/newArrivals';
import { CategoryModel } from '@/models/Category';
import { ProductModel, type IProduct } from '@/models/Product';
import { CollectionModel } from '@/models/Collection';
import {
  BRIDAL_ROOT_COLLECTION_SLUG,
  hasBridalProductAssignment,
  isBridalCategorySlug,
} from '@/lib/bridalCatalog';
import { normalizeCollectionAssignments } from '@/lib/productCollections';
import { hasCloudinaryImageReferences } from '@/services/cloudinaryImageReferences';
import {
  buildProductUpdateFields,
  createMongoSetUpdate,
} from '@/lib/productUpdateFields';
import { validateProductImageUpdates } from '@/lib/productImageUpdateValidation';
import type { GenderFilter, Product, ProductType } from '@/types/store';

function getOwnedCloudinaryImageIds(images: unknown): Set<string> {
  if (!Array.isArray(images)) return new Set();
  return new Set(
    images
      .filter(
        (image): image is string =>
          typeof image === 'string' && isPrimaryCloudinaryImageUrl(image)
      )
      .map(extractCloudinaryPublicId)
      .filter(Boolean)
  );
}

async function deleteUnreferencedProductImage(publicId: string): Promise<void> {
  try {
    if (await hasCloudinaryImageReferences(publicId)) return;
    if (!(await deleteCloudinaryImage(publicId))) {
      throw new Error('Cloudinary did not confirm image deletion.');
    }
  } catch (error: unknown) {
    console.error(`Could not clean up Cloudinary product image "${publicId}".`, error);
  }
}

export interface ProductQueryParams {
  q?: string;
  category?: string;
  collection?: string;
  jewelleryType?: string;
  gender?: string;
  productType?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: 'all' | 'in-stock' | 'made-to-order';
  discount?: 'all' | 'discounted' | '10-plus';
  minRating?: number;
  featured?: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  sort?: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'best-selling' | 'discount-desc';
  page?: number;
  limit?: number;
  includeInactive?: boolean;
  scope?: 'general' | 'bridal' | 'all';
}

function inferAudienceFromGender(
  gender: GenderFilter,
  categorySlug: string
): Product['audience'] {
  if (categorySlug === 'couple-jewellery') return 'couple';
  if (categorySlug === 'gift-collection') return 'gift';
  if (gender === 'Men') return 'him';
  if (gender === 'Unisex') return 'unisex';
  if (gender === 'Boys') return 'boys';
  if (gender === 'Girls') return 'girls';
  return 'her';
}

function getDefaultJewelleryTypes(categorySlug: string, secondaryCategories: string[]): string[] {
  const slugs = [categorySlug, ...secondaryCategories];
  return [
    ...new Set(
      slugs.flatMap((slug) =>
        slug.startsWith('bridal-') ? [slug, slug.slice('bridal-'.length)] : [slug]
      )
    ),
  ];
}

export function normalizeStaticProduct(
  p: Omit<
    Product,
    | 'price'
    | 'discountPrice'
    | 'images'
    | 'sku'
    | 'stock'
    | 'material'
    | 'weight'
    | 'featured'
    | 'isFeatured'
    | 'isActive'
  > &
    Partial<Product>
): Product {
  const effectivePrice = p.discountPrice ?? p.pricePkr;
  const originalPrice =
    p.oldPricePkr ??
    (p.discountPrice && p.price !== undefined && p.discountPrice < p.price ? p.price : undefined);
  const imgs = p.images?.length ? p.images : p.gallery?.length ? p.gallery : [p.image];
  return {
    ...p,
    name: normalizeJewellerySpelling(normalizeStarryBrand(p.name)),
    categoryLabel: p.categoryLabel
      ? normalizeJewellerySpelling(normalizeStarryBrand(p.categoryLabel))
      : p.categoryLabel,
    subcategory: p.subcategory
      ? normalizeJewellerySpelling(normalizeStarryBrand(p.subcategory))
      : p.subcategory,
    shortDescription: p.shortDescription
      ? normalizeJewellerySpelling(normalizeStarryBrand(p.shortDescription))
      : p.shortDescription,
    description: p.description
      ? normalizeJewellerySpelling(normalizeStarryBrand(p.description))
      : p.description,
    tag: p.tag ? normalizeJewellerySpelling(normalizeStarryBrand(p.tag)) : p.tag,
    pricePkr: effectivePrice,
    oldPricePkr: originalPrice,
    price: originalPrice ?? effectivePrice,
    discountPrice: originalPrice ? effectivePrice : null,
    images: imgs,
    gallery: p.gallery?.length ? p.gallery : imgs,
    image: imgs[0],
    sku: p.sku || p.id.toUpperCase(),
    stock: p.stock ?? (p.inStock ? 8 : 0),
    material: p.material || p.productType || '22K Gold',
    weight: p.weight || p.weightGrams || '10.0 g',
    weightGrams: p.weightGrams || p.weight || '10.0 g',
    featured: p.featured ?? Boolean(p.isBestSeller),
    isFeatured: Boolean(p.isFeatured),
    isActive: p.isActive ?? true,
  };
}

export function mapProductDoc(
  doc: IProduct | (Record<string, unknown> & { _id: unknown })
): Product {
  const rawImages = Array.isArray(doc.images)
    ? doc.images.map((image) => normalizeStarryBrand(String(image)))
    : [];
  const price = Number(doc.price ?? 0);
  const discountPrice =
    doc.discountPrice !== null && doc.discountPrice !== undefined
      ? Number(doc.discountPrice)
      : null;

  const hasDiscount = discountPrice !== null && discountPrice > 0 && discountPrice < price;
  const effectivePrice = hasDiscount ? discountPrice : price;
  const oldPricePkr = hasDiscount ? price : undefined;
  const stock = Number(doc.stock ?? 0);
  const gender = (doc.gender as GenderFilter) || 'Women';
  const categorySlug = String(doc.categorySlug || 'womens-jewellery');
  const weight = String(doc.weight || '10.0 g');

  return {
    id: String(doc._id),
    slug: String(doc.slug),
    name: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.name))),
    category: categorySlug,
    categoryId: doc.category ? String(doc.category) : undefined,
    categoryLabel: normalizeJewellerySpelling(
      normalizeStarryBrand(String(doc.categoryLabel || categorySlug))
    ),
    secondaryCategories: Array.isArray(doc.secondaryCategories)
      ? doc.secondaryCategories.map(String)
      : [],
    jewelleryTypes: Array.isArray(doc.jewelleryTypes)
      ? doc.jewelleryTypes.map(String)
      : getDefaultJewelleryTypes(
          categorySlug,
          Array.isArray(doc.secondaryCategories) ? doc.secondaryCategories.map(String) : []
        ),
    bridalStyles: Array.isArray(doc.bridalStyles) ? doc.bridalStyles.map(String) : [],
    subcategory: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.subcategory || ''))),
    subcategories: Array.isArray(doc.subcategories)
      ? doc.subcategories.map(String)
      : String(doc.subcategory || '').trim()
        ? [String(doc.subcategory)]
        : [],
    colors: Array.isArray(doc.colors) ? doc.colors.map(String) : [],
    occasions: Array.isArray(doc.occasions) ? doc.occasions.map(String) : [],
    cloudinaryPublicIds: [
      ...new Set([
        ...(Array.isArray(doc.cloudinaryPublicIds) ? doc.cloudinaryPublicIds.map(String) : []),
        ...rawImages.map(extractCloudinaryPublicId).filter(Boolean),
      ]),
    ],
    collection: String(doc.collectionSlug || 'everyday-fine-gold'),
    collectionSlugs: normalizeCollectionAssignments(
      String(doc.collectionSlug || 'everyday-fine-gold'),
      Array.isArray(doc.collectionSlugs) ? doc.collectionSlugs.map(String) : []
    ),
    weddingEvents: Array.isArray(doc.weddingEvents) ? doc.weddingEvents.map(String) : [],
    audience: inferAudienceFromGender(gender, categorySlug),
    gender,
    productType: (doc.productType as ProductType) || '22K Gold',
    pricePkr: effectivePrice,
    oldPricePkr,
    price,
    discountPrice,
    rating: Number(doc.rating ?? 4.9),
    reviewCount: Number(doc.reviewCount ?? 0),
    releaseOrder: doc.createdAt ? new Date(String(doc.createdAt)).getTime() : 0,
    salesRank: Number(doc.salesRank ?? 50),
    image: rawImages[0] || '/images/product-placeholder.svg',
    gallery: rawImages,
    images: rawImages,
    imagePosition: (doc.imagePosition as string | undefined) || 'center center',
    sku: String(doc.sku || ''),
    stock,
    material: String(doc.material || doc.productType || '22K Gold'),
    weight,
    weightGrams: weight,
    purityOptions:
      Array.isArray(doc.purityOptions) && doc.purityOptions.length > 0
        ? doc.purityOptions.map(String)
        : ['22K Yellow Gold'],
    sizeOptions:
      Array.isArray(doc.sizeOptions) && doc.sizeOptions.length > 0
        ? doc.sizeOptions.map(String)
        : ['Standard'],
    shortDescription:
      normalizeJewellerySpelling(normalizeStarryBrand(String(doc.shortDescription || ''))).trim() ||
      normalizeJewellerySpelling(normalizeStarryBrand(String(doc.description || ''))).slice(0, 150),
    description: normalizeJewellerySpelling(normalizeStarryBrand(String(doc.description || ''))),
    craftsmanshipNotes: Array.isArray(doc.craftsmanshipNotes)
      ? doc.craftsmanshipNotes.map(String)
      : [],
    featured: Boolean(doc.featured),
    isFeatured: Boolean(doc.isFeatured),
    showOnHomepage: Boolean(doc.showOnHomepage ?? doc.featured),
    isBestSeller: Boolean(doc.isBestSeller ?? doc.featured),
    isNewArrival: Boolean(doc.isNewArrival),
    newArrivalUntil: doc.newArrivalUntil
      ? new Date(String(doc.newArrivalUntil)).toISOString()
      : null,
    inStock: stock > 0,
    isActive: doc.isActive !== false,
    tag: doc.tag
      ? normalizeJewellerySpelling(normalizeStarryBrand(String(doc.tag)))
      : undefined,
    createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(String(doc.updatedAt)).toISOString() : undefined,
  };
}

function queryStaticProducts(params: ProductQueryParams): {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  source: 'static';
} {
  const normalized = PRODUCTS.map((p) => normalizeStaticProduct(p));
  const q = params.q?.trim().toLowerCase() ?? '';
  const minPrice = params.minPrice ?? 0;
  const maxPrice = params.maxPrice ?? Number.MAX_SAFE_INTEGER;
  const minRating = params.minRating ?? 0;

  const filtered = normalized.filter((p) => {
    if (params.scope === 'bridal' && !hasBridalProductAssignment(p)) return false;
    if (
      params.scope === 'general' &&
      (hasBridalProductAssignment(p) ||
        isBridalCategorySlug(p.category) ||
        p.secondaryCategories?.some(isBridalCategorySlug) === true)
    ) {
      return false;
    }
    if (
      params.scope !== 'bridal' &&
      !isStorefrontJewelryProduct(p.gender, p.category)
    ) {
      return false;
    }
    if (!params.includeInactive && !p.isActive) return false;
    if (!params.includeInactive && (!Number.isFinite(p.pricePkr) || p.pricePkr <= 0)) return false;

    if (q) {
      const secondaryNames =
        p.secondaryCategories
          ?.map((slug) => CATEGORIES.find((c) => c.slug === slug)?.name ?? '')
          .join(' ') ?? '';
      const haystack = `${p.name} ${p.categoryLabel} ${secondaryNames} ${p.shortDescription} ${p.description} ${p.productType} ${p.material} ${p.sku}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (
      params.collection &&
      params.collection !== 'all' &&
      p.collection !== params.collection &&
      !p.collectionSlugs?.includes(params.collection) &&
      !p.weddingEvents?.includes(params.collection)
    ) {
      return false;
    }

    const categoryGender =
      params.gender ??
      (params.category === 'mens-jewellery'
        ? 'men'
        : params.category === 'womens-jewellery'
          ? 'women'
          : undefined);
    if (!matchesStorefrontGenderFilter(p.gender, categoryGender)) {
      return false;
    }

    if (params.category && params.category !== 'all') {
      const catSlug = params.category === 'gifts' ? 'gift-collection' : params.category;
      if (
        catSlug !== 'jewelry' &&
        catSlug !== 'womens-jewellery' &&
        catSlug !== 'mens-jewellery'
      ) {
        const matchesCat =
          p.category === catSlug ||
          p.secondaryCategories?.includes(catSlug) ||
          p.jewelleryTypes?.includes(catSlug);
        if (!matchesCat) return false;
      }
    }

    if (
      params.jewelleryType &&
      params.jewelleryType !== 'all' &&
      (params.scope === 'bridal'
        ? !p.jewelleryTypes?.includes(params.jewelleryType)
        : !p.jewelleryTypes?.includes(params.jewelleryType) &&
          p.category !== params.jewelleryType &&
          !p.secondaryCategories?.includes(params.jewelleryType))
    ) {
      return false;
    }

    if (
      params.productType &&
      params.productType !== 'all' &&
      p.productType !== params.productType
    ) {
      return false;
    }

    if (p.pricePkr < minPrice || p.pricePkr > maxPrice) return false;

    if (params.availability === 'in-stock' && !p.inStock) return false;
    if (params.availability === 'made-to-order' && p.inStock) return false;

    if (params.discount && params.discount !== 'all') {
      const pct = getDiscountPercent(p.pricePkr, p.oldPricePkr);
      if (!pct) return false;
      if (params.discount === '10-plus' && pct < 10) return false;
    }

    if (minRating > 0 && p.rating < minRating) return false;
    if (params.featured && !p.featured) return false;
    if (params.isFeatured !== undefined && p.isFeatured !== params.isFeatured) return false;
    if (params.isNewArrival && !isActiveNewArrival(p)) return false;

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (params.sort) {
      case 'newest':
        return b.releaseOrder - a.releaseOrder;
      case 'price-asc':
        return a.pricePkr - b.pricePkr;
      case 'price-desc':
        return b.pricePkr - a.pricePkr;
      case 'best-selling':
        return b.salesRank - a.salesRank;
      case 'discount-desc':
        return (
          (getDiscountPercent(b.pricePkr, b.oldPricePkr) ?? 0) -
          (getDiscountPercent(a.pricePkr, a.oldPricePkr) ?? 0)
        );
      case 'featured':
      default:
        return Number(b.featured) - Number(a.featured) || b.salesRank - a.salesRank;
    }
  });

  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(100, Math.max(1, params.limit ?? 24));
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;

  return {
    products: sorted.slice(start, start + limit),
    total,
    page,
    limit,
    totalPages,
    source: 'static',
  };
}

export async function listProducts(params: ProductQueryParams = {}): Promise<{
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  source: 'mongodb' | 'static';
}> {
  if (!isMongoConfigured()) {
    return queryStaticProducts(params);
  }

  await connectDB();
  const [totalExisting, activeCategorySlugsByAudience, bridalCategorySlugs] = await Promise.all([
    ProductModel.estimatedDocumentCount(),
    params.includeInactive
      ? Promise.resolve({ Women: [] as string[], Men: [] as string[] })
      : Promise.all([
          getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Women']),
          getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Men']),
        ]).then(([Women, Men]) => ({ Women, Men })),
    params.scope === 'general'
      ? CategoryModel.distinct('slug', {
          $or: [
            { isBridalCategory: true },
            { slug: /^bridal(?:-|$)/i },
            { slug: 'complete-bridal-sets' },
          ],
        })
      : Promise.resolve([] as string[]),
  ]);
  if (totalExisting === 0) {
    return queryStaticProducts(params);
  }

  const filter: Record<string, unknown> = {};
  if (!params.includeInactive) filter.price = { $gt: 0 };
  if (params.scope === 'bridal') {
    filter.$and = [
      {
        $or: [
          { collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG },
          { collectionSlugs: BRIDAL_ROOT_COLLECTION_SLUG },
        ],
      },
    ];
  } else if (params.scope === 'general') {
    filter.$nor = [
      { collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG },
      { collectionSlugs: BRIDAL_ROOT_COLLECTION_SLUG },
      ...(bridalCategorySlugs.length
        ? [
            { categorySlug: { $in: bridalCategorySlugs } },
            { secondaryCategories: { $in: bridalCategorySlugs } },
          ]
        : []),
    ];
  }

  if (params.q && params.q.trim()) {
    const query = params.q.trim();
    const regex = new RegExp(escapeRegex(query), 'i');
    const textSearch = query.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim().replace(/\s+/g, ' ');
    const textSearchQuery = textSearch.includes(' ') ? `"${textSearch}"` : textSearch;
    const searchFilters: Record<string, unknown>[] = [
      { sku: regex },
      { shortDescription: regex },
    ];

    if (textSearchQuery) {
      searchFilters.push({ $text: { $search: textSearchQuery } });
    }

    const searchResults = await Promise.all(
      searchFilters.map((searchFilter) =>
        ProductModel.distinct('_id', { ...filter, ...searchFilter })
      )
    );
    const matchingIds = new Set(searchResults.flat().map(String));
    filter._id = {
      $in: [...matchingIds].map((id) => new mongoose.Types.ObjectId(id)),
    };
  }

  if (params.category && params.category !== 'all') {
    const catSlug = params.category === 'gifts' ? 'gift-collection' : params.category;
    if (
      catSlug !== 'jewelry' &&
      catSlug !== 'womens-jewellery' &&
      catSlug !== 'mens-jewellery'
    ) {
      filter.$and = [
        ...(Array.isArray(filter.$and) ? (filter.$and as Record<string, unknown>[]) : []),
        {
          $or: [
            { categorySlug: catSlug },
            { secondaryCategories: catSlug },
            { jewelleryTypes: catSlug },
          ],
        },
      ];
    }
  }

  if (params.jewelleryType && params.jewelleryType !== 'all') {
    filter.$and = [
      ...(Array.isArray(filter.$and) ? (filter.$and as Record<string, unknown>[]) : []),
      params.scope === 'bridal'
        ? { jewelleryTypes: params.jewelleryType }
        : {
            $or: [
              { jewelleryTypes: params.jewelleryType },
              { categorySlug: params.jewelleryType },
              { secondaryCategories: params.jewelleryType },
            ],
          },
    ];
  }

  if (params.collection && params.collection !== 'all') {
    const assignedProductIds = await CollectionModel.findOne({ slug: params.collection })
      .select('productIds')
      .lean();
    filter.$and = [
      ...(Array.isArray(filter.$and) ? (filter.$and as Record<string, unknown>[]) : []),
      {
        $or: [
          { collectionSlug: params.collection },
          { collectionSlugs: params.collection },
          { weddingEvents: params.collection },
          ...(assignedProductIds?.productIds?.length
            ? [{ _id: { $in: assignedProductIds.productIds } }]
            : []),
        ],
      },
    ];
  }

  if (!params.includeInactive) {
    filter.isActive = true;
    const categoryGender =
      params.gender ??
      (params.category === 'mens-jewellery'
        ? 'men'
        : params.category === 'womens-jewellery'
          ? 'women'
          : undefined);
    const normalizedGender = categoryGender?.toLowerCase();
    const unisexCategorySlugs = [
      ...activeCategorySlugsByAudience.Women,
      ...activeCategorySlugsByAudience.Men,
    ];
    const categoryGroups =
      normalizedGender === 'men'
        ? [
            { gender: 'Men', categorySlugs: activeCategorySlugsByAudience.Men },
            { gender: 'Unisex', categorySlugs: unisexCategorySlugs },
          ]
        : normalizedGender === 'women'
          ? [
              { gender: 'Women', categorySlugs: activeCategorySlugsByAudience.Women },
              { gender: 'Girls', categorySlugs: activeCategorySlugsByAudience.Women },
              { gender: 'Unisex', categorySlugs: unisexCategorySlugs },
            ]
          : normalizedGender === 'girls'
            ? [{ gender: 'Girls', categorySlugs: activeCategorySlugsByAudience.Women }]
            : normalizedGender === 'unisex'
              ? [{ gender: 'Unisex', categorySlugs: unisexCategorySlugs }]
              : !normalizedGender || normalizedGender === 'all'
                ? [
                    { gender: 'Women', categorySlugs: activeCategorySlugsByAudience.Women },
                    { gender: 'Girls', categorySlugs: activeCategorySlugsByAudience.Women },
                    { gender: 'Men', categorySlugs: activeCategorySlugsByAudience.Men },
                    { gender: 'Unisex', categorySlugs: unisexCategorySlugs },
                  ]
                : [];
    if (params.scope === 'bridal') {
      filter.gender =
        normalizedGender === 'men'
          ? { $in: ['Men', 'Unisex'] }
          : normalizedGender === 'women'
            ? { $in: ['Women', 'Girls', 'Unisex'] }
            : normalizedGender === 'girls'
              ? 'Girls'
              : normalizedGender === 'boys'
                ? 'Boys'
                : normalizedGender === 'unisex'
                  ? 'Unisex'
                  : { $in: STOREFRONT_JEWELRY_GENDERS };
    } else if (categoryGroups.length > 0) {
      filter.$or = categoryGroups.map((group) => ({
        gender: group.gender,
        categorySlug: { $in: group.categorySlugs },
      }));
    } else {
      filter._id = { $in: [] };
    }
  } else if (params.gender && params.gender !== 'all') {
    const normalizedGender = params.gender.toLowerCase();
    filter.gender =
      normalizedGender === 'women'
        ? { $in: ['Women', 'Girls', 'Unisex'] }
        : normalizedGender === 'men'
          ? { $in: ['Men', 'Unisex'] }
          : normalizedGender === 'unisex'
            ? 'Unisex'
            : normalizedGender === 'girls'
              ? 'Girls'
              : normalizedGender === 'boys'
                ? 'Boys'
                : { $in: [] };
  }

  if (params.isFeatured !== undefined) {
    filter.isFeatured = params.isFeatured;
  }

  if (params.productType && params.productType !== 'all') {
    filter.productType = params.productType;
  }

  if (params.availability === 'in-stock') {
    filter.stock = { $gt: 0 };
  } else if (params.availability === 'made-to-order') {
    filter.stock = { $lte: 0 };
  }

  if (params.minRating && params.minRating > 0) {
    filter.rating = { $gte: params.minRating };
  }

  if (params.featured) {
    filter.featured = true;
  }

  if (params.isNewArrival) {
    filter.isNewArrival = true;
    filter.$and = [
      ...(Array.isArray(filter.$and) ? (filter.$and as Record<string, unknown>[]) : []),
      {
        $or: [{ newArrivalUntil: null }, { newArrivalUntil: { $gt: new Date() } }],
      },
    ];
  }

  const sortMap: Record<string, Record<string, 1 | -1>> = {
    newest: { createdAt: -1 },
    'price-asc': { effectivePrice: 1 },
    'price-desc': { effectivePrice: -1 },
    'best-selling': { salesRank: -1, createdAt: -1 },
    'discount-desc': { discountPercent: -1, createdAt: -1 },
    featured: { featured: -1, salesRank: -1, createdAt: -1 },
  };
  const sortSpec = sortMap[params.sort || 'featured'] || sortMap.featured;

  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(100, Math.max(1, params.limit ?? 24));
  const start = (page - 1) * limit;
  const pipeline: mongoose.PipelineStage[] = [
    { $match: filter },
    {
      $addFields: {
        effectivePrice: {
          $cond: [
            {
              $and: [
                { $gt: ['$discountPrice', 0] },
                { $lt: ['$discountPrice', '$price'] },
              ],
            },
            '$discountPrice',
            '$price',
          ],
        },
      },
    },
  ];

  const effectivePriceRange: { $gte?: number; $lte?: number } = {};
  if (params.minPrice !== undefined && params.minPrice > 0) {
    effectivePriceRange.$gte = params.minPrice;
  }
  if (params.maxPrice !== undefined && params.maxPrice < 50000000) {
    effectivePriceRange.$lte = params.maxPrice;
  }
  if (Object.keys(effectivePriceRange).length > 0) {
    pipeline.push({ $match: { effectivePrice: effectivePriceRange } });
  }

  if (params.discount === 'discounted') {
    pipeline.push({ $match: { $expr: { $lt: ['$effectivePrice', '$price'] } } });
  }

  if (params.discount === '10-plus' || params.sort === 'discount-desc') {
    pipeline.push({
      $addFields: {
        discountPercent: {
          $round: [
            {
              $multiply: [
                { $divide: [{ $subtract: ['$price', '$effectivePrice'] }, '$price'] },
                100,
              ],
            },
            0,
          ],
        },
      },
    });
  }

  if (params.discount === '10-plus') {
    pipeline.push({ $match: { discountPercent: { $gte: 10 } } });
  }

  pipeline.push({
    $facet: {
      metadata: [{ $count: 'total' }],
      products: [{ $sort: sortSpec }, { $skip: start }, { $limit: limit }],
    },
  });

  const [result] = await ProductModel.aggregate<{
    metadata: Array<{ total: number }>;
    products: Array<Record<string, unknown> & { _id: unknown }>;
  }>(pipeline);
  const mapped = (result?.products ?? []).map((product) => mapProductDoc(product));
  const total = result?.metadata[0]?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    products: mapped,
    total,
    page,
    limit,
    totalPages,
    source: 'mongodb',
  };
}

export async function listNewArrivals({
  limit = 4,
  page = 1,
  scope,
}: {
  limit?: number;
  page?: number;
  scope?: ProductQueryParams['scope'];
} = {}): Promise<{
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  source: 'mongodb' | 'static';
}> {
  const result = await listProducts({
    isNewArrival: true,
    sort: 'newest',
    limit,
    page,
    scope,
  });
  return {
    ...result,
    products: sortNewArrivalsByCreatedAt(result.products),
  };
}

export async function getProductByIdOrSlug(
  idOrSlug: string,
  includeInactive = false
): Promise<Product | null> {
  if (!isMongoConfigured()) {
    const found = PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    const product = found ? normalizeStaticProduct(found) : null;
    return product && (includeInactive || product.pricePkr > 0) ? product : null;
  }

  await connectDB();
  const totalExisting = await ProductModel.estimatedDocumentCount();
  if (totalExisting === 0) {
    const found = PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    const product = found ? normalizeStaticProduct(found) : null;
    return product && (includeInactive || product.pricePkr > 0) ? product : null;
  }

  const query: Record<string, unknown> = mongoose.Types.ObjectId.isValid(idOrSlug)
    ? { _id: idOrSlug }
    : { slug: idOrSlug.toLowerCase().trim() };

  if (!includeInactive) {
    const doc = await ProductModel.findOne(query).lean();
    if (!doc || doc.isActive !== true) return null;
    const category = await CategoryModel.findOne({
      slug: doc.categorySlug,
      isActive: true,
      audience:
        doc.gender === 'Men'
          ? 'Men'
          : doc.gender === 'Unisex'
            ? { $in: ['Women', 'Men'] }
            : 'Women',
    }).select('slug').lean();
    if (
      !category ||
      !isStorefrontJewelryProduct(doc.gender, doc.categorySlug, new Set([doc.categorySlug]))
    ) return null;
    if (!Number.isFinite(Number(doc.price)) || Number(doc.price) <= 0) return null;
    return mapProductDoc(doc);
  }

  const doc = await ProductModel.findOne(query).lean();
  return doc ? mapProductDoc(doc) : null;
}

export async function createProduct(input: {
  name: string;
  slug?: string;
  description: string;
  shortDescription?: string;
  category: string;
  gender: GenderFilter;
  productType?: ProductType;
  price: number;
  discountPrice?: number | null;
  images: string[];
  sku: string;
  stock: number;
  material: string;
  weight: string;
  purityOptions?: string[];
  sizeOptions?: string[];
  craftsmanshipNotes?: string[];
  featured?: boolean;
  isNewArrival?: boolean;
  newArrivalUntil?: Date | null;
  isActive?: boolean;
  tag?: string;
  subcategory?: string;
  colors?: string[];
  occasions?: string[];
  collectionSlug?: string;
  collectionSlugs?: string[];
  subcategories?: string[];
  jewelleryTypes?: string[];
  bridalStyles?: string[];
  weddingEvents?: string[];
  cloudinaryPublicIds?: string[];
  showOnHomepage?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
}): Promise<Product> {
  if (!Number.isFinite(input.price) || input.price <= 0) {
    throw new Error('Price in PKR must be greater than 0.');
  }
  await connectDB();

  if (!STOREFRONT_JEWELRY_GENDERS.includes(input.gender as (typeof STOREFRONT_JEWELRY_GENDERS)[number])) {
    throw new Error('Choose a supported storefront audience.');
  }

  let categoryDoc = null;
  if (mongoose.Types.ObjectId.isValid(input.category)) {
    categoryDoc = await CategoryModel.findById(input.category).lean();
  }
  if (!categoryDoc) {
    categoryDoc = await CategoryModel.findOne({ slug: input.category.toLowerCase().trim() }).lean();
  }

  if (!categoryDoc) {
    throw new Error('Selected category was not found.');
  }
  if (
    !isStorefrontJewelryProduct(input.gender, categoryDoc.slug, new Set([categoryDoc.slug])) ||
    categoryDoc.isActive !== true ||
    !isCategoryAudienceCompatible(input.gender, categoryDoc.audience)
  ) {
    throw new Error('Select an active category for this product audience.');
  }
  const parentCategory = categoryDoc.parentId
    ? await CategoryModel.findById(categoryDoc.parentId).select('slug').lean()
    : null;

  const baseSlug = slugify(input.slug?.trim() || input.name);
  let uniqueSlug = baseSlug;
  const slugConflict = await ProductModel.findOne({ slug: uniqueSlug }).lean();
  if (slugConflict) {
    uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  }

  const skuConflict = await ProductModel.findOne({ sku: input.sku }).lean();
  if (skuConflict) {
    throw new Error(`SKU "${input.sku}" is already assigned to another product.`);
  }

  const doc = await ProductModel.create({
    name: input.name,
    slug: uniqueSlug,
    description: input.description,
    shortDescription:
      input.shortDescription?.trim() || input.description.slice(0, 150),
    category: categoryDoc._id,
    categorySlug: categoryDoc.slug,
    categoryLabel: categoryDoc.name,
    secondaryCategories: parentCategory?.slug ? [parentCategory.slug] : [],
    subcategory: input.subcategory || '',
    subcategories: input.subcategories?.length
      ? input.subcategories
      : input.subcategory
        ? [input.subcategory]
        : [],
    jewelleryTypes: input.jewelleryTypes?.length
      ? input.jewelleryTypes
      : [categoryDoc.slug],
    weddingEvents: input.weddingEvents || [],
    bridalStyles: input.bridalStyles || [],
    colors: input.colors?.length ? input.colors : [],
    occasions: input.occasions?.length ? input.occasions : [],
    cloudinaryPublicIds: input.cloudinaryPublicIds?.length
      ? input.cloudinaryPublicIds
      : input.images.map(extractCloudinaryPublicId).filter(Boolean),
    collectionSlug:
      input.collectionSlug ||
      (input.productType === 'Polki & Kundan'
        ? 'royal-heritage-kundan'
        : 'everyday-fine-gold'),
    collectionSlugs: normalizeCollectionAssignments(
      input.collectionSlug ||
        (input.productType === 'Polki & Kundan'
          ? 'royal-heritage-kundan'
          : 'everyday-fine-gold'),
      input.collectionSlugs
    ),
    gender: input.gender,
    productType: input.productType || '22K Gold',
    price: input.price,
    discountPrice:
      input.discountPrice && input.discountPrice > 0 && input.discountPrice < input.price
        ? input.discountPrice
        : null,
    images: input.images,
    sku: input.sku,
    stock: input.stock,
    material: input.material,
    weight: input.weight,
    purityOptions: input.purityOptions?.length ? input.purityOptions : [input.material],
    sizeOptions: input.sizeOptions?.length ? input.sizeOptions : ['Standard'],
    craftsmanshipNotes: input.craftsmanshipNotes?.length
      ? input.craftsmanshipNotes
      : [
          'Hallmarked Luxeora purity verification enclosed',
          'Dispatched in velvet-lined presentation packaging',
        ],
    featured: input.featured ?? false,
    isFeatured: input.isFeatured ?? false,
    isBestSeller: input.isBestSeller ?? input.featured ?? false,
    showOnHomepage: input.showOnHomepage ?? true,
    isNewArrival: input.isNewArrival ?? false,
    newArrivalUntil: input.isNewArrival
      ? input.newArrivalUntil ?? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      : null,
    isActive: input.isActive ?? true,
    tag: input.tag ?? '',
  });

  return mapProductDoc(doc);
}

export async function updateProduct(
  idOrSlug: string,
  input: Record<string, unknown>
): Promise<Product | null> {
  if (
    input.price !== undefined &&
    (typeof input.price !== 'number' || !Number.isFinite(input.price) || input.price <= 0)
  ) {
    throw new Error('Price in PKR must be greater than 0.');
  }
  await connectDB();
  const query = mongoose.Types.ObjectId.isValid(idOrSlug)
    ? { _id: idOrSlug }
    : { slug: idOrSlug.toLowerCase().trim() };
  const existing = await ProductModel.findOne(query).lean();
  if (!existing) return null;
  validateProductImageUpdates(
    Array.isArray(input.images) ? input.images : undefined,
    Array.isArray(existing.images)
      ? existing.images.filter((image): image is string => typeof image === 'string')
      : [],
    hasBridalProductAssignment(existing)
  );
  const previousImageIds = getOwnedCloudinaryImageIds(existing.images);

  let categoryDoc = existing.category
    ? await CategoryModel.findById(existing.category).lean()
    : null;
  if (typeof input.category === 'string' && input.category.trim()) {
    categoryDoc = mongoose.Types.ObjectId.isValid(input.category)
      ? await CategoryModel.findById(input.category).lean()
      : await CategoryModel.findOne({ slug: input.category.toLowerCase().trim() }).lean();
    if (!categoryDoc) {
      throw new Error('Selected category was not found.');
    }
  }

  const nextGender = typeof input.gender === 'string' ? input.gender : existing.gender;
  const nextActive =
    typeof input.isActive === 'boolean' ? input.isActive : existing.isActive !== false;
  const nextCategorySlug = categoryDoc?.slug ?? existing.categorySlug;
  if (
    nextActive &&
    !isStorefrontJewelryProduct(
      nextGender,
      nextCategorySlug,
      categoryDoc ? new Set([categoryDoc.slug]) : undefined
    ) ||
    !STOREFRONT_JEWELRY_GENDERS.includes(
      nextGender as (typeof STOREFRONT_JEWELRY_GENDERS)[number]
    )
  ) {
    throw new Error('Choose a supported storefront audience and jewellery category.');
  }
  if (
    nextActive &&
    (categoryDoc?.isActive !== true ||
      !isCategoryAudienceCompatible(nextGender, categoryDoc.audience))
  ) {
    throw new Error('Select an active category for this product audience.');
  }
  if (
    input.isFeatured === true &&
    (!nextActive ||
      !isStorefrontJewelryProduct(
        nextGender,
        nextCategorySlug,
        categoryDoc ? new Set([categoryDoc.slug]) : undefined
      ) ||
      categoryDoc?.isActive !== true ||
      !isCategoryAudienceCompatible(nextGender, categoryDoc.audience))
  ) {
    throw new Error('Only active jewellery in an active matching audience category can be featured.');
  }

  const updates = buildProductUpdateFields(input);
  if (input.collectionSlug !== undefined || input.collectionSlugs !== undefined) {
    const nextPrimaryCollection =
      typeof input.collectionSlug === 'string'
        ? input.collectionSlug
        : String(existing.collectionSlug || 'everyday-fine-gold');
    updates.collectionSlug = nextPrimaryCollection;
    updates.collectionSlugs = normalizeCollectionAssignments(
      nextPrimaryCollection,
      Array.isArray(input.collectionSlugs)
        ? input.collectionSlugs.filter((slug): slug is string => typeof slug === 'string')
        : Array.isArray(existing.collectionSlugs)
          ? existing.collectionSlugs.map(String)
          : []
    );
  }
  if (Array.isArray(input.images) && input.cloudinaryPublicIds === undefined) {
    updates.cloudinaryPublicIds = input.images
      .map(extractCloudinaryPublicId)
      .filter(Boolean);
  }

  if (input.isNewArrival === true) {
    updates.isNewArrival = true;
    updates.newArrivalUntil =
      input.newArrivalUntil instanceof Date
        ? input.newArrivalUntil
        : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  } else if (input.isNewArrival === false) {
    updates.isNewArrival = false;
    updates.newArrivalUntil = null;
  }

  if (typeof input.slug === 'string' && input.slug.trim()) {
    updates.slug = slugify(input.slug);
  }

  if (typeof input.category === 'string' && input.category.trim()) {
    if (!categoryDoc) {
      throw new Error('Selected category was not found.');
    }
    updates.category = categoryDoc._id;
    updates.categorySlug = categoryDoc.slug;
    updates.categoryLabel = categoryDoc.name;
  }

  const updated = await ProductModel.findOneAndUpdate(query, createMongoSetUpdate(updates), {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) return null;
  if (Array.isArray(input.images)) {
    const nextImageIds = getOwnedCloudinaryImageIds(input.images);
    await Promise.all(
      [...previousImageIds]
        .filter((publicId) => !nextImageIds.has(publicId))
        .map(deleteUnreferencedProductImage)
    );
  }
  return mapProductDoc(updated);
}

export async function deleteProduct(idOrSlug: string): Promise<boolean> {
  await connectDB();
  const query = mongoose.Types.ObjectId.isValid(idOrSlug)
    ? { _id: idOrSlug }
    : { slug: idOrSlug.toLowerCase().trim() };

  const existing = await ProductModel.findOne(query).select('images').lean();
  if (!existing) return false;
  const deleted = await ProductModel.findOneAndDelete(query);
  if (!deleted) return false;
  await Promise.all(
    [...getOwnedCloudinaryImageIds(existing.images)].map(deleteUnreferencedProductImage)
  );
  return true;
}

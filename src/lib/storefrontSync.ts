import {
  CATEGORIES as STATIC_CATEGORIES,
  COLLECTIONS as STATIC_COLLECTIONS,
  PRODUCTS as STATIC_PRODUCTS,
} from '@/data/catalog';
import {
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_COLLECTIONS,
  INITIAL_ADMIN_COUPONS,
  INITIAL_ADMIN_PRODUCTS,
  INITIAL_ADMIN_REVIEWS,
  INITIAL_ADMIN_SETTINGS,
  INITIAL_CONTENT_PAGES,
  INITIAL_HOMEPAGE_CONFIG,
} from '@/data/adminMockData';
import type {
  AdminCategory,
  AdminCollection,
  AdminHomepageConfig,
  AdminProduct,
  StorefrontCmsSnapshot,
} from '@/types/admin';
import type { CategoryInfo, CollectionInfo, Product } from '@/types/store';
import { normalizeJewellerySpelling, normalizeStarryBrand } from '@/lib/brand';
import { migrateFeaturedCategoryIds } from '@/lib/categorySelection';

export const CMS_STORAGE_KEY = 'starry_cms_snapshot_v1';
const LEGACY_CMS_STORAGE_KEY = 'zarza_cms_snapshot_v1';
export const CMS_SYNC_EVENT = 'starry-cms-updated';

const PRESERVED_BRAND_IDENTIFIERS = new Set([
  'code',
  'slug',
  'collectionSlug',
  'sku',
  'id',
  'ctaLink',
  'bestSellersLinkHref',
  'url',
  'href',
  'contactEmail',
  'adminEmail',
  'image',
  'images',
  'imageUrl',
  'productImage',
  'thumbnail',
  'instagram',
  'facebook',
  'tiktok',
  'youtube',
  'merchantId',
  'bankDetails',
]);

function migrateStoredBrand(value: unknown, key?: string): unknown {
  if (typeof value === 'string') {
    return PRESERVED_BRAND_IDENTIFIERS.has(key ?? '')
      ? value
      : normalizeJewellerySpelling(normalizeStarryBrand(value));
  }
  if (Array.isArray(value)) {
    return value.map((item) => migrateStoredBrand(item, key));
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([childKey, childValue]) => [
        childKey,
        migrateStoredBrand(childValue, childKey),
      ])
    );
  }
  return value;
}

export function slugifyValue(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function getDefaultCmsSnapshot(): StorefrontCmsSnapshot {
  return {
    products: INITIAL_ADMIN_PRODUCTS,
    categories: INITIAL_ADMIN_CATEGORIES,
    collections: INITIAL_ADMIN_COLLECTIONS,
    reviews: INITIAL_ADMIN_REVIEWS,
    coupons: INITIAL_ADMIN_COUPONS,
    homepageConfig: INITIAL_HOMEPAGE_CONFIG,
    contentPages: INITIAL_CONTENT_PAGES,
    settings: INITIAL_ADMIN_SETTINGS,
    updatedAt: '2025-12-09T00:00:00.000Z',
  };
}

export function loadCmsSnapshot(): StorefrontCmsSnapshot {
  const defaults = getDefaultCmsSnapshot();
  if (typeof window === 'undefined') {
    return defaults;
  }

  try {
    const raw =
      window.localStorage.getItem(CMS_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_CMS_STORAGE_KEY);
    if (!raw) return defaults;

    const rawParsed = migrateStoredBrand(JSON.parse(raw)) as Record<string, unknown>;
    if (
      rawParsed.homepageConfig &&
      typeof rawParsed.homepageConfig === 'object' &&
      !Array.isArray(rawParsed.homepageConfig)
    ) {
      delete (rawParsed.homepageConfig as Record<string, unknown>).heroBanners;
    }
    const parsed = rawParsed as Partial<StorefrontCmsSnapshot>;
    const parsedHomepage: Partial<AdminHomepageConfig> = parsed.homepageConfig ?? {};

    return {
      products:
        Array.isArray(parsed.products) && parsed.products.length > 0
          ? parsed.products.map((p) => ({
              ...p,
              sizes: Array.isArray(p.sizes) ? p.sizes : p.variations?.map((v) => v.size).filter(Boolean) ?? ['Standard'],
              colors: Array.isArray(p.colors) ? p.colors : p.variations?.map((v) => v.color).filter(Boolean) ?? ['Champagne Gold'],
              material: p.material ?? p.variations?.[0]?.material ?? '22K Gold-Plated Alloy',
              showOnHomepage: p.showOnHomepage ?? true,
              onSale: p.onSale ?? Boolean(p.salePrice && p.salePrice < p.price),
            }))
          : defaults.products,
      categories:
        Array.isArray(parsed.categories) && parsed.categories.length > 0
          ? parsed.categories.map((c, idx) => {
              const category = { ...c } as AdminCategory;
              const legacyOrder = category.displayOrder;
              category.sortOrder =
                typeof category.sortOrder === 'number'
                  ? category.sortOrder
                  : typeof legacyOrder === 'number'
                    ? legacyOrder
                    : idx + 1;
              delete category.displayOrder;
              category.isActive = typeof category.isActive === 'boolean' ? category.isActive : true;
              return category;
            })
          : defaults.categories,
      collections:
        Array.isArray(parsed.collections) && parsed.collections.length > 0
          ? parsed.collections
          : defaults.collections,
      reviews:
        Array.isArray(parsed.reviews) && parsed.reviews.length > 0
          ? parsed.reviews
          : defaults.reviews,
      coupons:
        Array.isArray(parsed.coupons) && parsed.coupons.length > 0
          ? parsed.coupons
          : defaults.coupons,
      homepageConfig: {
        ...defaults.homepageConfig,
        ...parsedHomepage,
        newArrivalsTitle:
          parsedHomepage.newArrivalsTitle === 'New Arrivals' ||
          !parsedHomepage.newArrivalsTitle?.trim()
            ? defaults.homepageConfig.newArrivalsTitle
            : parsedHomepage.newArrivalsTitle,
        bestSellersTitle:
          parsedHomepage.bestSellersTitle === 'Best Sellers' ||
          !parsedHomepage.bestSellersTitle?.trim()
            ? defaults.homepageConfig.bestSellersTitle
            : parsedHomepage.bestSellersTitle,
        bestSellersLinkText:
          parsedHomepage.bestSellersLinkText?.trim() ||
          defaults.homepageConfig.bestSellersLinkText,
        bestSellersLinkHref:
          parsedHomepage.bestSellersLinkHref?.trim() ||
          defaults.homepageConfig.bestSellersLinkHref,
        promoBanners:
          Array.isArray(parsedHomepage.promoBanners) && parsedHomepage.promoBanners.length > 0
            ? parsedHomepage.promoBanners
            : defaults.homepageConfig.promoBanners,
        featuredCategoryIds:
          Array.isArray(parsedHomepage.featuredCategoryIds)
            ? migrateFeaturedCategoryIds(parsedHomepage.featuredCategoryIds)
            : defaults.homepageConfig.featuredCategoryIds,
        sectionOrder:
          Array.isArray(parsedHomepage.sectionOrder) && parsedHomepage.sectionOrder.length > 0
            ? parsedHomepage.sectionOrder
            : defaults.homepageConfig.sectionOrder,
      },
      contentPages:
        Array.isArray(parsed.contentPages) && parsed.contentPages.length > 0
          ? parsed.contentPages
          : defaults.contentPages,
      settings: parsed.settings
        ? {
            ...defaults.settings,
            ...parsed.settings,
            general: { ...defaults.settings.general, ...parsed.settings.general },
            store: { ...defaults.settings.store, ...parsed.settings.store },
            shipping: { ...defaults.settings.shipping, ...parsed.settings.shipping },
            payment: { ...defaults.settings.payment, ...parsed.settings.payment },
            tax: { ...defaults.settings.tax, ...parsed.settings.tax },
            notifications: {
              ...defaults.settings.notifications,
              ...parsed.settings.notifications,
            },
            security: { ...defaults.settings.security, ...parsed.settings.security },
          }
        : defaults.settings,
      updatedAt: parsed.updatedAt ?? defaults.updatedAt,
    };
  } catch {
    return defaults;
  }
}

export function saveCmsSnapshot(snapshot: StorefrontCmsSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    const homepageConfig = { ...snapshot.homepageConfig } as AdminHomepageConfig & {
      heroBanners?: unknown;
    };
    delete homepageConfig.heroBanners;
    const cleanSnapshot = { ...snapshot, homepageConfig };
    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cleanSnapshot));
    window.dispatchEvent(new CustomEvent(CMS_SYNC_EVENT, { detail: cleanSnapshot }));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function resetCmsSnapshot(): StorefrontCmsSnapshot {
  const defaults = getDefaultCmsSnapshot();
  saveCmsSnapshot(defaults);
  return defaults;
}

const JEWELRY_CATEGORY_SLUGS = new Set([
  'earrings',
  'necklaces',
  'rings',
  'bracelets',
  'bangles',
  'anklets',
  'bridal-jewelry',
  'jewelry-sets',
]);

const FASHION_ACC_SLUGS = new Set(['watches', 'bags-purses', 'hair-accessories']);

export function adminCategoryToCategoryInfo(
  cat: AdminCategory,
  products: AdminProduct[]
): CategoryInfo {
  const publishedMatching = products.filter(
    (p) =>
      p.status === 'Published' &&
      (p.category.toLowerCase() === cat.name.toLowerCase() ||
        slugifyValue(p.category) === cat.slug)
  );

  const staticFallback = STATIC_CATEGORIES.find((s) => s.slug === cat.slug);

  return {
    id: cat.id,
    slug: cat.slug,
    name: cat.name,
    tagline: cat.description || staticFallback?.tagline || 'Curated luxury pieces',
    audience: cat.audience ?? (cat.slug === 'gift-collections' ? 'Curated' : 'Women'),
    parentCategory: cat.parentCategory
      ? {
          slug: slugifyValue(cat.parentCategory),
          name: cat.parentCategory,
        }
      : undefined,
    parentId: cat.parentId ?? null,
    parentCategorySlug: cat.parentCategory ? slugifyValue(cat.parentCategory) : null,
    subcategories: cat.subcategories,
    image: cat.image,
    showInMenu: true,
    isActive: cat.isActive,
    productCount: publishedMatching.length > 0 ? publishedMatching.length : cat.productCount,
    activeProductCount: cat.activeProductCount ?? cat.productCount,
    sortOrder: cat.sortOrder,
    updatedAt: cat.updatedAt,
  };
}

export function adminProductToStoreProduct(
  p: AdminProduct,
  categories: AdminCategory[],
  collections: AdminCollection[]
): Product {
  const matchedCat = categories.find(
    (c) =>
      c.name.toLowerCase() === p.category.toLowerCase() ||
      c.slug === slugifyValue(p.category)
  );
  const categorySlug = matchedCat?.slug ?? slugifyValue(p.category);

  const secondaryCategories: string[] = [];
  if (JEWELRY_CATEGORY_SLUGS.has(categorySlug)) {
    secondaryCategories.push(
      'jewelry',
      p.gender === 'Men' ? 'mens-jewellery' : 'womens-jewellery'
    );
  }
  if (FASHION_ACC_SLUGS.has(categorySlug)) {
    secondaryCategories.push('fashion-accessories');
  }
  if (categorySlug === 'gift-collections') {
    secondaryCategories.push('gift-collection');
  }

  const matchedCol = collections.find((c) => c.productIds.includes(p.id));
  const staticMatch = STATIC_PRODUCTS.find((s) => s.slug === p.slug);

  const activePrice =
    p.salePrice !== null && p.salePrice > 0 && p.salePrice < p.price
      ? p.salePrice
      : p.price;
  const oldPrice =
    p.salePrice !== null && p.salePrice > 0 && p.salePrice < p.price ? p.price : undefined;

  const badge: Product['badge'] = p.newArrival
    ? 'New'
    : p.onSale && oldPrice
    ? 'Sale'
    : p.bestSeller
    ? 'Hot'
    : undefined;

  const sizeOptions =
    p.sizes.length > 0
      ? p.sizes
      : p.variations.map((v) => v.size).filter(Boolean);
  const purityOptions =
    p.colors.length > 0
      ? p.colors
      : p.variations.map((v) => v.color).filter(Boolean);

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: categorySlug,
    categoryId: matchedCat?.id,
    categoryLabel: p.category,
    secondaryCategories,
    collection: matchedCol?.slug ?? staticMatch?.collection ?? 'bridal-atelier',
    audience:
      p.gender === 'Men'
        ? 'him'
        : p.gender === 'Unisex'
          ? 'unisex'
          : p.gender === 'Girls'
            ? 'girls'
            : p.gender === 'Boys'
              ? 'boys'
              : 'her',
    gender: (p.gender as Product['gender']) || 'Women',
    productType:
      p.material.toLowerCase().includes('pearl')
        ? 'Pearl'
        : p.material.toLowerCase().includes('kundan')
        ? 'Polki & Kundan'
        : p.material.toLowerCase().includes('zircon')
        ? 'Diamond & Gemstone'
        : '22K Gold',
    pricePkr: activePrice,
    oldPricePkr: oldPrice,
    price: activePrice,
    discountPrice: oldPrice ? activePrice : null,
    rating: staticMatch?.rating ?? 4.9,
    reviewCount: staticMatch?.reviewCount ?? Math.max(12, Math.round(p.soldCount / 18)),
    releaseOrder: Date.parse(p.createdAt) || 20,
    salesRank: p.soldCount,
    image: p.images[0] ?? staticMatch?.image ?? '/images/gold_jhumka_earrings_1796227151935.jpg',
    gallery: p.images.length > 0 ? p.images : staticMatch?.gallery ?? [],
    images: p.images,
    sku: p.sku,
    stock: p.stock,
    material: p.material || p.variations[0]?.material || '22K Gold-Plated Alloy',
    weight: staticMatch?.weight ?? '20.0 g',
    weightGrams: staticMatch?.weightGrams ?? '20.0 g',
    purityOptions: purityOptions.length > 0 ? purityOptions : ['Champagne Gold'],
    sizeOptions: sizeOptions.length > 0 ? sizeOptions : ['Standard'],
    shortDescription:
      p.description.length > 110 ? `${p.description.slice(0, 107)}...` : p.description,
    description: p.description,
    craftsmanshipNotes:
      staticMatch?.craftsmanshipNotes ?? [
        `Crafted in ${p.material || 'signature champagne gold finish'}`,
        'Anti-tarnish protective seal for humid Pakistani weather',
        'Arrives in a ribboned keepsake gift box',
      ],
    featured: p.featured,
    isFeatured: p.isFeatured ?? false,
    isBestSeller: p.bestSeller,
    isNewArrival: p.newArrival,
    inStock: p.stock > 0,
    isActive: p.status === 'Published',
    tag: p.tags[0],
    badge,
    createdAt: p.createdAt,
  };
}

export function adminCollectionToCollectionInfo(col: AdminCollection): CollectionInfo {
  const staticFallback = STATIC_COLLECTIONS.find((s) => s.slug === col.slug);
  return {
    slug: col.slug,
    title: col.name,
    subtitle: col.subtitle,
    description: col.description || staticFallback?.description || col.subtitle,
    image: col.image,
    pieceCount: col.productIds.length,
  };
}

export function getPublishedStoreProducts(snapshot: StorefrontCmsSnapshot): Product[] {
  const activeCatNames = new Set(
    snapshot.categories.filter((c) => c.isActive).map((c) => c.name.toLowerCase())
  );

  return snapshot.products
    .filter(
      (p) =>
        p.status === 'Published' &&
        (activeCatNames.size === 0 || activeCatNames.has(p.category.toLowerCase()) || !snapshot.categories.some((c) => c.name.toLowerCase() === p.category.toLowerCase()))
    )
    .map((p) => adminProductToStoreProduct(p, snapshot.categories, snapshot.collections));
}

'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownUp,
  Columns2,
  Columns3,
  Columns4,
  SlidersHorizontal,
} from 'lucide-react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/product/ProductCard';
import { JEWELLERY_TYPE_OPTIONS } from '@/data/jewelleryTypes';
import { hasBridalProductAssignment } from '@/lib/bridalCatalog';
import { isActiveNewArrival } from '@/lib/newArrivals';
import { productBelongsToCollection } from '@/lib/productCollections';
import type { StoreCollection } from '@/services/collectionService';
import type { Product } from '@/types/store';

type SignatureShortcutFilter =
  | { kind: 'new-arrivals' }
  | { kind: 'best-sellers' }
  | { kind: 'bridal' }
  | { kind: 'category'; slugs: string[] };

interface SignatureShortcut {
  id: string;
  label: string;
  filter: SignatureShortcutFilter;
}

const PRODUCT_GRID_OPTIONS = [
  { columns: 2, Icon: Columns2 },
  { columns: 3, Icon: Columns3 },
  { columns: 4, Icon: Columns4 },
] as const;

export default function CollectionDetailClient({
  slug,
  initialCollection,
  initialProducts,
  signaturePresentation = false,
  referencePresentation = false,
}: {
  slug: string;
  initialCollection: StoreCollection;
  initialProducts: Product[];
  signaturePresentation?: boolean;
  referencePresentation?: boolean;
}) {
  const {
    activeCollections,
    activeStoreCategories,
    publishedProducts,
    newArrivalProducts,
    catalogLoading,
    catalogError,
    menuData,
  } = useStorefrontCms();
  const { addToCart } = useStore();
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedShortcutId, setSelectedShortcutId] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [gridColumns, setGridColumns] = useState<2 | 3 | 4>(4);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc'>(
    'featured'
  );

  const collection = useMemo(
    () => activeCollections.find((c) => c.slug === slug) ?? initialCollection,
    [activeCollections, initialCollection, slug]
  );

  const collectionProducts = useMemo(() => {
    if (!collection) return [];
    const idSet = new Set(collection.productIds);
    const sourceProducts = publishedProducts.length > 0 ? publishedProducts : initialProducts;
    return sourceProducts.filter(
      (product) => idSet.has(product.id) || productBelongsToCollection(product, slug)
    );
  }, [collection, initialProducts, publishedProducts, slug]);
  const signatureNavigation = useMemo(() => {
    const quickLinks =
      menuData?.settings.showQuickLinks === false ? [] : (menuData?.quickLinks ?? []);
    const findQuickLink = (pattern: RegExp) =>
      quickLinks.find((link) => link.isActive && pattern.test(link.label));
    const categorySource =
      menuData?.settings.showCategories === false
        ? []
        : menuData?.categories.length
          ? menuData.categories
          : activeStoreCategories;
    const findCategories = (matches: (category: (typeof categorySource)[number]) => boolean) =>
      categorySource.filter(
        (category) =>
          category.isActive !== false &&
          category.showInMenu !== false &&
          matches(category)
      );
    const newArrivalsLink = findQuickLink(/new arrivals/i);
    const bestSellersLink = findQuickLink(/best sellers/i);
    const bridalLink = findQuickLink(/bridal/i);
    const earrings = findCategories((category) =>
      /earrings?|jhumkas?|chandbali|ear-cuffs?/.test(
        `${category.slug} ${category.name}`.toLowerCase()
      )
    );
    const necklaceSets = findCategories(
      (category) =>
        /necklace.*sets?|jewel(?:ry|lery)-sets/.test(`${category.slug} ${category.name}`.toLowerCase())
    );
    const bangles = findCategories((category) =>
      /bangles?/.test(`${category.slug} ${category.name}`.toLowerCase())
    );
    const shortcuts: Array<SignatureShortcut | null> = [
      newArrivalsLink
        ? {
            id: `link-${newArrivalsLink.id}`,
            label: 'New arrivals',
            filter: { kind: 'new-arrivals' },
          }
        : null,
      bestSellersLink
        ? {
            id: `link-${bestSellersLink.id}`,
            label: 'Best sellers',
            filter: { kind: 'best-sellers' },
          }
        : null,
      earrings.length > 0
        ? {
            id: 'category-earrings',
            label: 'Earrings',
            filter: { kind: 'category', slugs: earrings.map((category) => category.slug) },
          }
        : null,
      necklaceSets.length > 0
        ? {
            id: 'category-necklace-sets',
            label: 'Necklace sets',
            filter: {
              kind: 'category',
              slugs: necklaceSets.map((category) => category.slug),
            },
          }
        : null,
      bangles.length > 0
        ? {
            id: 'category-bangles',
            label: 'Bangles',
            filter: { kind: 'category', slugs: bangles.map((category) => category.slug) },
          }
        : null,
      bridalLink || activeCollections.some((item) => item.isBridalCollection)
        ? {
            id: bridalLink ? `link-${bridalLink.id}` : 'bridal-collection',
            label: 'Bridal',
            filter: { kind: 'bridal' },
          }
        : null,
    ];
    return shortcuts.filter((shortcut): shortcut is SignatureShortcut => shortcut !== null);
  }, [activeCollections, activeStoreCategories, menuData]);
  const selectedShortcut = signatureNavigation.find(
    (shortcut) => shortcut.id === selectedShortcutId
  );
  const baseProducts = useMemo(() => {
    if (!referencePresentation || !selectedShortcut) return collectionProducts;

    const filter = selectedShortcut.filter;
    switch (filter.kind) {
      case 'new-arrivals':
        return newArrivalProducts;
      case 'best-sellers': {
        const newArrivalIds = new Set(newArrivalProducts.map((product) => product.id));
        return publishedProducts.filter(
          (product) =>
            (product.isBestSeller || product.featured) && !newArrivalIds.has(product.id)
        );
      }
      case 'category': {
        const categorySlugs = new Set(filter.slugs);
        return publishedProducts.filter(
          (product) =>
            categorySlugs.has(product.category) ||
            product.secondaryCategories?.some((slug) => categorySlugs.has(slug)) === true ||
            product.jewelleryTypes?.some((slug) => categorySlugs.has(slug)) === true
        );
      }
      case 'bridal': {
        const bridalCollections = activeCollections.filter(
          (item) => item.isBridalCollection
        );
        const bridalCollectionProductIds = new Set(
          bridalCollections.flatMap((item) => item.productIds)
        );
        const bridalCategorySlugs = new Set(
          activeStoreCategories
            .filter((category) => category.isBridalCategory)
            .map((category) => category.slug)
        );
        return publishedProducts.filter(
          (product) =>
            hasBridalProductAssignment(product) ||
            bridalCollectionProductIds.has(product.id) ||
            bridalCollections.some((item) => productBelongsToCollection(product, item.slug)) ||
            [product.category, ...(product.secondaryCategories ?? [])].some((slug) =>
              bridalCategorySlugs.has(slug)
            )
        );
      }
      default:
        return collectionProducts;
    }
  }, [
    activeCollections,
    activeStoreCategories,
    collectionProducts,
    newArrivalProducts,
    publishedProducts,
    selectedShortcut,
    referencePresentation,
  ]);
  const availableTypes = useMemo(() => {
    const assigned = new Set(
      baseProducts.flatMap((product) => [
        ...(product.jewelleryTypes ?? []),
        product.category,
        ...(product.secondaryCategories ?? []),
      ])
    );
    const labels = new Map<string, string>([
      ...JEWELLERY_TYPE_OPTIONS.filter((type) => type.slug !== 'all').map(
        (type) => [type.slug, type.label] as const
      ),
      ...activeStoreCategories.map((category) => [category.slug, category.name] as const),
    ]);
    return [...assigned]
      .filter((slug) => slug !== 'womens-jewellery' && slug !== 'mens-jewellery')
      .map((slug) => ({
        slug,
        label:
          labels.get(slug) ??
          slug.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
      }));
  }, [activeStoreCategories, baseProducts]);
  const products = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const filtered = baseProducts.filter((product) => {
      if (
        searchTerm &&
        !`${product.name} ${product.categoryLabel} ${product.description} ${product.sku}`
          .toLowerCase()
          .includes(searchTerm)
      ) {
        return false;
      }
      if (
        selectedType !== 'all' &&
        product.category !== selectedType &&
        !product.secondaryCategories?.includes(selectedType) &&
        !product.jewelleryTypes?.includes(selectedType)
      ) {
        return false;
      }
      return true;
    });
    return [...filtered].sort((left, right) => {
      switch (sortBy) {
        case 'newest':
          return right.releaseOrder - left.releaseOrder;
        case 'price-asc':
          return left.pricePkr - right.pricePkr;
        case 'price-desc':
          return right.pricePkr - left.pricePkr;
        case 'featured':
        default:
          return Number(right.featured) - Number(left.featured) || right.salesRank - left.salesRank;
      }
    });
  }, [baseProducts, query, selectedType, sortBy]);
  const displayName = signaturePresentation ? 'Signature Collection' : collection.name;
  const description = signaturePresentation
    ? (collection.description || collection.subtitle).replace(/luxury/gi, 'signature')
    : collection.description || collection.subtitle;
  const signatureGridColumnsClass =
    gridColumns === 2
      ? 'md:grid-cols-2 lg:grid-cols-2'
      : gridColumns === 3
        ? 'md:grid-cols-3 lg:grid-cols-3'
        : 'md:grid-cols-3 lg:grid-cols-4';

  if (!collection) {
    return (
      <div className="bg-[#FFF8F1] min-h-screen px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Collection Not Found</h1>
        <p className="text-sm text-[#7A5B4C]">
          This curated capsule is currently inactive or unavailable.
        </p>
        <Link
          href="/collections"
          className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-sm font-semibold hover:bg-[#3B2117]"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className={`${referencePresentation ? 'bg-[#FAF7EF]' : 'bg-[#FFF8F1]'} min-h-screen`}>
      {referencePresentation ? (
        <section className="bg-[#FAF7EF]">
          <div className="mx-auto max-w-[1920px] px-4 pb-10 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-12">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs text-[#716B64]"
            >
              <Link href="/" className="hover:text-[#292521]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#292521]">{displayName}</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F36]">
              The Starry Collection
            </p>
            <h1 className="mt-6 font-sans text-4xl font-medium leading-none tracking-tight text-[#292521] sm:text-6xl">
              {displayName}
            </h1>
            {signatureNavigation.length > 0 && (
              <div
                role="group"
                aria-label="Filter products by collection"
                className="mt-7 flex flex-wrap gap-3"
              >
                {signatureNavigation.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selectedShortcutId === item.id}
                    onClick={() => {
                      setSelectedShortcutId((current) =>
                        current === item.id ? null : item.id
                      );
                      setSelectedType('all');
                      setQuery('');
                    }}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full border px-5 text-sm transition-colors sm:min-h-[66px] sm:px-7 sm:text-base ${
                      selectedShortcutId === item.id
                        ? 'border-[#C6A15B] bg-[#F5F0E6] text-[#8E6F36]'
                        : 'border-[#E5DED3] bg-[#FFFEFA] text-[#292521] hover:border-[#C6A15B] hover:text-[#8E6F36]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-12">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <nav className="text-xs text-[#7A5B4C] flex items-center gap-2">
              <Link href="/" className="hover:text-[#3B2117]">
                Home
              </Link>
              <span>/</span>
              <Link href="/collections" className="hover:text-[#3B2117]">
                Collections
              </Link>
              <span>/</span>
              <span className="text-[#3B2117] font-semibold">{displayName}</span>
            </nav>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3B2117]">
              {displayName}
            </h1>
            <p className="text-sm sm:text-base text-[#7A5B4C] max-w-2xl">
              {description}
            </p>
          </div>
        </div>
      )}

      <div
        className={
          referencePresentation
            ? 'mx-auto max-w-[1920px] px-4 pb-12 sm:px-6 lg:px-8'
            : 'mx-auto max-w-[1380px] px-4 py-12 sm:px-6 lg:px-8'
        }
      >
        {collectionProducts.length === 0 && catalogLoading && initialProducts.length === 0 ? (
          <p role="status" className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-12 text-center text-sm text-[#7A5B4C]">
            Loading {displayName} jewellery…
          </p>
        ) : collectionProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-12 text-center space-y-3">
            {catalogError && initialProducts.length === 0 && (
              <p role="alert" className="text-sm text-[#8B3027]">
                The live product catalog could not be loaded: {catalogError}
              </p>
            )}
            <p className="font-serif text-2xl font-semibold text-[#3B2117]">
              No published items assigned to {displayName} yet
            </p>
            <p className="text-sm text-[#7A5B4C]">
              Assign products to this collection inside Admin → Collections.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-xs font-semibold"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <>
            {referencePresentation ? (
              <>
                <div className="flex min-h-[46px] flex-nowrap items-center gap-x-4 border-y border-[#DED7C9] bg-[#FFFEFA] px-3 sm:gap-x-6 sm:px-5">
                  <button
                    type="button"
                    onClick={() => setFiltersOpen((open) => !open)}
                    aria-expanded={filtersOpen}
                    aria-controls="signature-collection-filters"
                    className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#292521]"
                  >
                    <SlidersHorizontal className="h-[18px] w-[18px]" strokeWidth={2} />
                    Filter
                  </button>
                  <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
                    <ArrowDownUp
                      className="h-4 w-4 shrink-0 text-[#292521]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#292521]">Sort</span>
                    <select
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(
                          event.target.value as
                            | 'featured'
                            | 'newest'
                            | 'price-asc'
                            | 'price-desc'
                        )
                      }
                      aria-label="Sort products"
                      className="h-8 w-[88px] cursor-pointer border-0 bg-transparent px-0 text-xs font-medium text-[#292521] focus:outline-none sm:w-auto sm:px-1"
                    >
                      <option value="featured">Featured</option>
                      <option value="newest">Newest</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                  <span className="ml-auto shrink-0 text-xs tabular-nums text-[#6F5A50]">
                    {products.length} {products.length === 1 ? 'Result' : 'Results'}
                  </span>
                  <div
                    role="group"
                    aria-label="Product layout"
                    className="hidden items-center gap-1 sm:flex"
                  >
                    {PRODUCT_GRID_OPTIONS.map(({ columns, Icon }) => (
                      <button
                        key={columns}
                        type="button"
                        aria-label={`Show ${columns} columns`}
                        aria-pressed={gridColumns === columns}
                        onClick={() => setGridColumns(columns)}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                          gridColumns === columns
                            ? 'text-[#292521]'
                            : 'text-[#B9B7B2] hover:text-[#716B64]'
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </button>
                    ))}
                  </div>
                </div>
                <div
                  id="signature-collection-filters"
                  className={`${filtersOpen ? 'grid' : 'hidden'} gap-3 border-b border-[#DED7C9] bg-[#FFFEFA] p-4 sm:grid-cols-2`}
                >
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={`Search ${displayName.toLowerCase()}...`}
                      aria-label={`Search ${displayName}`}
                      className="h-11 rounded-xl border border-[#E5DED3] bg-white px-4 text-sm text-[#292521] focus:border-[#C6A15B] focus:outline-none"
                    />
                    <select
                      value={selectedType}
                      onChange={(event) => setSelectedType(event.target.value)}
                      aria-label="Filter by jewellery type"
                      className="h-11 rounded-xl border border-[#E5DED3] bg-white px-3 text-sm text-[#292521]"
                    >
                      <option value="all">All jewellery types</option>
                      {availableTypes.map((type) => (
                        <option key={type.slug} value={type.slug}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
              </>
            ) : (
              <>
                <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_auto]">
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={`Search ${displayName.toLowerCase()}...`}
                    aria-label={`Search ${displayName}`}
                    className="h-11 rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-4 text-sm text-[#3B2117] focus:border-[#9A7138] focus:outline-none"
                  />
                  <select
                    value={selectedType}
                    onChange={(event) => setSelectedType(event.target.value)}
                    aria-label="Filter by jewellery type"
                    className="h-11 rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-sm text-[#3B2117]"
                  >
                    <option value="all">All jewellery types</option>
                    {availableTypes.map((type) => (
                      <option key={type.slug} value={type.slug}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={sortBy}
                    onChange={(event) =>
                      setSortBy(
                        event.target.value as
                          | 'featured'
                          | 'newest'
                          | 'price-asc'
                          | 'price-desc'
                      )
                    }
                    aria-label="Sort products"
                    className="h-11 rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-sm text-[#3B2117]"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
                <p className="mb-4 text-xs text-[#7A5B4C]">{products.length} designs</p>
              </>
            )}
            {products.length === 0 ? (
              <p className={`rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-10 text-center text-sm text-[#7A5B4C] ${referencePresentation ? 'mt-6' : ''}`}>
                {selectedShortcut?.filter.kind === 'bridal'
                  ? 'No published products are assigned to Bridal yet.'
                  : 'No products match these filters.'}
              </p>
            ) : (
              <div
                className={
                  referencePresentation
                    ? `grid grid-cols-2 gap-5 sm:gap-6 ${signatureGridColumnsClass} mt-14`
                    : 'grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4'
                }
              >
                {products.map((product) => (
                  <article key={product.id} className="flex flex-col">
                    <ProductCard product={product} />
                    <div className="mt-2 space-y-2 px-0.5">
                      <p
                        className={`text-xs font-semibold ${
                          product.stock > 0 ? 'text-[#39704A]' : 'text-[#9B352B]'
                        }`}
                      >
                        {product.stock > 0 ? `${product.stock} in stock` : 'Currently out of stock'}
                      </p>
                      <p className="line-clamp-2 min-h-10 text-xs leading-5 text-[#6B5D53]">
                        {product.shortDescription || product.description}
                      </p>
                      <button
                        type="button"
                        disabled={product.stock <= 0}
                        onClick={() => addToCart(product)}
                        className="w-full rounded-full bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] transition-colors hover:bg-[#3B2117] disabled:cursor-not-allowed disabled:bg-[#9C8C80]"
                      >
                        {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

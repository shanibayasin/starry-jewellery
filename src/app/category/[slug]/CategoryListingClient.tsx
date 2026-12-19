'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowDownUp, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { getDiscountPercent } from '@/data/catalog';
import { matchesStorefrontGenderFilter } from '@/lib/catalogRules';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import type { CategoryInfo, ProductType } from '@/types/store';
import { ProductCard } from '@/components/product/ProductCard';

type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'best-selling';

function formatFacetLabel(value: string): string {
  return value
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function CategoryListingClient({
  slug,
  initialCategory,
}: {
  slug: string;
  initialCategory: CategoryInfo;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const normalizedSlug = slug === 'gifts' ? 'gift-collections' : slug === 'gift-collection' ? 'gift-collections' : slug;

  const {
    hydrated,
    catalogLoading,
    catalogError,
    categoryDataLoaded,
    activeStoreCategories,
    publishedProducts,
  } = useStorefrontCms();
  const categories = activeStoreCategories;

  const [sortBy, setSortBy] = useState<SortKey>('best-selling');
  const [selectedType, setSelectedType] = useState<'all' | ProductType>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [discountedOnly, setDiscountedOnly] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [bridalProducts, setBridalProducts] = useState<import('@/types/store').Product[]>([]);
  const [bridalCatalogLoading, setBridalCatalogLoading] = useState(
    initialCategory.isBridalCategory === true
  );
  const [bridalCatalogError, setBridalCatalogError] = useState('');

  const category = initialCategory.isBridalCategory
    ? initialCategory
    : categoryDataLoaded
    ? categories.find((candidate) => candidate.slug === normalizedSlug || candidate.slug === slug)
    : initialCategory;
  const isBridalCategory = category?.isBridalCategory === true;
  useEffect(() => {
    if (!isBridalCategory) return;
    let active = true;
    setBridalCatalogLoading(true);
    fetch(
      `/api/products?scope=bridal&category=${encodeURIComponent(initialCategory.slug)}&limit=100`,
      { cache: 'no-store' }
    )
      .then(async (response) => {
        const result = (await response.json()) as { products?: import('@/types/store').Product[]; error?: string };
        if (!response.ok) throw new Error(result.error || `Bridal category request failed with HTTP ${response.status}.`);
        return result.products ?? [];
      })
      .then((products) => {
        if (active) {
          setBridalProducts(products);
          setBridalCatalogError('');
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setBridalProducts([]);
          setBridalCatalogError(error instanceof Error ? error.message : 'Bridal products could not be loaded.');
        }
      })
      .finally(() => {
        if (active) setBridalCatalogLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialCategory.slug, isBridalCategory]);

  const loading = isBridalCategory ? bridalCatalogLoading : !hydrated || catalogLoading;
  const requestedGender = searchParams.get('gender')?.toLowerCase();
  const selectedGender =
    requestedGender === 'men' || requestedGender === 'women'
      ? requestedGender
      : category?.audience === 'Men'
        ? 'men'
        : 'women';

  const categorySlugs = useMemo(() => {
    const slugs = new Set<string>();
    const ids = new Set<string>();
    if (category) {
      slugs.add(category.slug);
      if (category.id) ids.add(category.id);
    }

    let changed = true;
    while (changed) {
      changed = false;
      for (const candidate of categories) {
        if (slugs.has(candidate.slug)) continue;
        const hasParent =
          (candidate.parentId && ids.has(candidate.parentId)) ||
          (!candidate.parentId &&
            candidate.parentCategorySlug &&
            slugs.has(candidate.parentCategorySlug));
        if (hasParent) {
          slugs.add(candidate.slug);
          if (candidate.id) ids.add(candidate.id);
          changed = true;
        }
      }
    }
    return slugs;
  }, [categories, category]);

  const childCategories = useMemo(
    () =>
      categories
        .filter(
          (candidate) =>
            category !== undefined &&
            (candidate.parentId === category.id ||
              candidate.parentCategorySlug === category.slug ||
              candidate.slug.startsWith(`${category.slug}-`) ||
              candidate.slug.endsWith(`-${category.slug}`))
        )
        .sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0)),
    [categories, category]
  );

  const categoryProducts = useMemo(() => {
    const sourceProducts = isBridalCategory ? bridalProducts : publishedProducts;
    const matchesCategory = sourceProducts.filter(
      (product) =>
        categorySlugs.has(product.category) ||
        product.jewelleryTypes?.some((type) => categorySlugs.has(type)) ||
        product.secondaryCategories?.some((categorySlug) => categorySlugs.has(categorySlug))
    );
    return matchesCategory.filter((product) =>
      matchesStorefrontGenderFilter(product.gender, selectedGender)
    );
  }, [publishedProducts, bridalProducts, isBridalCategory, categorySlugs, selectedGender]);

  const occasionFacets = useMemo(() => {
    const facets = new Map<string, string>();
    for (const product of categoryProducts) {
      for (const value of [...(product.occasions ?? []), ...(product.weddingEvents ?? [])]) {
        const key = value.trim().toLowerCase();
        if (key && !facets.has(key)) facets.set(key, value.trim());
      }
    }
    return [...facets.values()].slice(0, 4);
  }, [categoryProducts]);

  const products = useMemo(() => {
    const filtered = categoryProducts.filter((p) => {
      if (selectedType !== 'all' && p.productType !== selectedType) return false;
      if (inStockOnly && !p.inStock) return false;
      if (discountedOnly && !getDiscountPercent(p.pricePkr, p.oldPricePkr)) return false;
      if (
        selectedOccasion &&
        ![...(p.occasions ?? []), ...(p.weddingEvents ?? [])].some(
          (value) => value.trim().toLowerCase() === selectedOccasion.toLowerCase()
        )
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.releaseOrder - a.releaseOrder;
        case 'price-asc':
          return a.pricePkr - b.pricePkr;
        case 'price-desc':
          return b.pricePkr - a.pricePkr;
        case 'best-selling':
          return b.salesRank - a.salesRank;
        case 'featured':
        default:
          return Number(b.featured) - Number(a.featured) || b.salesRank - a.salesRank;
      }
    });
  }, [categoryProducts, selectedType, inStockOnly, discountedOnly, selectedOccasion, sortBy]);

  const updateGender = (gender: 'men' | 'women') => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set('gender', gender);
    const query = nextParams.toString();
    router.replace(
      query
        ? `/category/${encodeURIComponent(slug)}?${query}`
        : `/category/${encodeURIComponent(slug)}`,
      { scroll: false }
    );
  };

  if (categoryDataLoaded && !category) {
    return (
      <div className="bg-[#FFF8F1] min-h-screen px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Category Not Found</h1>
        <p className="text-sm text-[#7A5B4C]">
          The collection you requested is not available. Browse all categories or return to Shop All.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/categories"
            className="px-6 py-2.5 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-sm font-semibold hover:bg-[#3B2117]"
          >
            View All Categories
          </Link>
          <Link
            href="/shop"
            className="px-6 py-2.5 rounded-full border border-[#EAD8C6] bg-[#FFFDF9] text-[#3B2117] text-sm font-semibold hover:border-[#5A2E1B]"
          >
            Shop All
          </Link>
        </div>
      </div>
    );
  }

  const rawCategoryIntro = category?.description?.trim() || category?.tagline?.trim() || '';
  const categoryIntro =
    category && rawCategoryIntro.toLowerCase().startsWith(`${category.name.toLowerCase()} from starry`)
      ? category.seoDescription?.trim() ?? ''
      : rawCategoryIntro;

  return (
    <div className="min-h-screen bg-[#FBF8F2] text-[#2B241F]">
      <section className="border-b border-[#E7DCCB] bg-[#FBF8F2]">
        <div className="mx-auto max-w-[1720px] px-5 pt-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#735F4D] sm:text-sm">
            <Link href="/" className="transition-colors hover:text-[#9A6B2F]">Home</Link>
            <span aria-hidden="true">/</span>
            {category?.parentCategory ? (
              <>
                <Link href={`/category/${category.parentCategory.slug}`} className="transition-colors hover:text-[#9A6B2F]">
                  {category.parentCategory.name}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            ) : (
              <>
                <Link href="/categories" className="transition-colors hover:text-[#9A6B2F]">Categories</Link>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span className="font-medium text-[#3B3028]">{category?.name ?? 'Collection'}</span>
          </nav>
        </div>

        <div className="mx-auto max-w-[1100px] px-5 pb-8 pt-8 text-center sm:px-8 sm:pb-10 sm:pt-9 lg:pb-11">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A36D2C] sm:text-xs">
            The Starry Edit
          </p>
          <h1 className="mt-3 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-0.5 text-[#29221D] sm:gap-x-5">
            <span className="font-serif text-[42px] font-normal leading-[0.95] sm:text-6xl lg:text-7xl">
              {category?.name ?? 'Fine Jewellery'}
            </span>
            <span
              className="text-[42px] leading-none text-[#B9874B] sm:text-6xl lg:text-7xl"
              style={{ fontFamily: 'var(--font-alex-brush)' }}
            >
              Collection
            </span>
          </h1>
          {categoryIntro && (
            <p className="mx-auto mt-5 max-w-[790px] text-sm leading-6 text-[#66574B] sm:mt-6 sm:text-base sm:leading-8">
              {categoryIntro}
            </p>
          )}

          {(childCategories.length > 0 || occasionFacets.length > 0) && (
            <div className="mx-auto mt-7 flex max-w-[960px] flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-8 sm:gap-x-9">
              {childCategories.slice(0, 4).map((child) => (
                <Link
                  key={child.slug}
                  href={`/category/${child.slug}`}
                  className="border-b border-transparent pb-1 text-xs font-medium text-[#594B40] transition-colors hover:border-[#B9874B] hover:text-[#9A6B2F] sm:text-sm"
                >
                  {child.name}
                </Link>
              ))}
              {occasionFacets.map((occasion) => (
                <button
                  key={occasion}
                  type="button"
                  onClick={() =>
                    setSelectedOccasion((current) =>
                      current.toLowerCase() === occasion.toLowerCase() ? '' : occasion
                    )
                  }
                  aria-pressed={selectedOccasion.toLowerCase() === occasion.toLowerCase()}
                  className={`border-b pb-1 text-xs font-medium transition-colors sm:text-sm ${
                    selectedOccasion.toLowerCase() === occasion.toLowerCase()
                      ? 'border-[#B9874B] text-[#9A6B2F]'
                      : 'border-transparent text-[#594B40] hover:border-[#B9874B] hover:text-[#9A6B2F]'
                  }`}
                >
                  {formatFacetLabel(occasion)}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[1720px] px-5 pb-10 pt-5 sm:px-8 sm:pb-12 sm:pt-6 lg:px-12">
        {(isBridalCategory ? bridalCatalogError : catalogError) && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-[#B94A3E]/35 bg-[#B94A3E]/10 px-4 py-3 text-sm text-[#8C2E24]"
          >
            The live product catalog could not be loaded: {isBridalCategory ? bridalCatalogError : catalogError}
          </p>
        )}

        <div className="mb-7 border-y border-[#E4D9C9] bg-[#FFFDF9]">
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8">
              <button
                type="button"
                aria-expanded={filtersOpen}
                aria-controls="category-filter-panel"
                onClick={() => setFiltersOpen((open) => !open)}
                className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                  filtersOpen ? 'text-[#9A6B2F]' : 'text-[#29221D] hover:text-[#9A6B2F]'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filter
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
              </button>
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#29221D]">
                <ArrowDownUp className="h-4 w-4" />
                <span>Sort</span>
                <select
                  id="cat-sort"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortKey)}
                  aria-label="Sort products"
                  className="max-w-[150px] bg-transparent text-sm font-medium text-[#51453B] outline-none"
                >
                  <option value="best-selling">Popular</option>
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
              <button
                type="button"
                onClick={() => setSortBy('featured')}
                aria-pressed={sortBy === 'featured'}
                className={`border-b pb-0.5 text-sm transition-colors ${
                  sortBy === 'featured'
                    ? 'border-[#B9874B] font-semibold text-[#9A6B2F]'
                    : 'border-transparent text-[#51453B] hover:border-[#B9874B] hover:text-[#9A6B2F]'
                }`}
              >
                Featured
              </button>
            </div>
            <span className="ml-auto text-xs tabular-nums text-[#806B58]">
              {products.length} {products.length === 1 ? 'Result' : 'Results'}
            </span>
          </div>

          {filtersOpen && (
            <div id="category-filter-panel" className="grid gap-4 border-t border-[#EEE5D9] px-3 py-4 sm:grid-cols-2 sm:px-5 lg:grid-cols-4">
              <label className="flex flex-col gap-1.5 text-xs font-medium text-[#66574B]">
                Jewellery type
                <select
                  aria-label="Filter by product type"
                  value={selectedType}
                  onChange={(event) => setSelectedType(event.target.value as 'all' | ProductType)}
                  className="h-10 rounded-sm border border-[#DCCFBE] bg-white px-3 text-sm text-[#29221D]"
                >
                  <option value="all">All finishes</option>
                  <option value="22K Gold">22K Gold</option>
                  <option value="18K Gold">18K Gold</option>
                  <option value="Polki & Kundan">Polki &amp; Kundan</option>
                  <option value="Diamond & Gemstone">Diamond &amp; Gemstone</option>
                  <option value="Pearl">Pearl</option>
                  <option value="Fashion Jewelry">Fashion Jewellery</option>
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm text-[#51453B]">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(event) => setInStockOnly(event.target.checked)}
                  className="accent-[#9A6B2F]"
                />
                In stock
              </label>
              <label className="flex items-center gap-2 text-sm text-[#51453B]">
                <input
                  type="checkbox"
                  checked={discountedOnly}
                  onChange={(event) => setDiscountedOnly(event.target.checked)}
                  className="accent-[#9A6B2F]"
                />
                On sale
              </label>
              <label className="flex flex-col gap-1.5 text-xs font-medium text-[#66574B]">
                Audience
                <select
                  aria-label="Filter by audience"
                  value={selectedGender}
                  onChange={(event) => updateGender(event.currentTarget.value as 'men' | 'women')}
                  className="h-10 rounded-sm border border-[#DCCFBE] bg-white px-3 text-sm text-[#29221D]"
                >
                  <option value="women">Women</option>
                  <option value="men">Men</option>
                </select>
              </label>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[340px] bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-10 text-center space-y-3">
            <p className="font-serif text-2xl font-semibold text-[#3B2117]">
              {categoryProducts.length === 0
                ? `No products in ${category?.name} yet`
                : `No matching pieces in ${category?.name}`}
            </p>
            <p className="text-sm text-[#7A5B4C]">
              {categoryProducts.length === 0
                ? 'Please check back soon for new pieces in this category.'
                : 'Try resetting your type or availability filters above.'}
            </p>
            {categoryProducts.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedType('all');
                  setInStockOnly(false);
                  setDiscountedOnly(false);
                  setSelectedOccasion('');
                }}
                className="border-b border-[#9A6B2F] pb-1 text-sm font-medium text-[#775321]"
              >
                Reset Category Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { formatPkr, getDiscountPercent } from '@/data/catalog';
import { matchesStorefrontGenderFilter } from '@/lib/catalogRules';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import type { CategoryInfo, ProductType } from '@/types/store';
import { ProductCard } from '@/components/product/ProductCard';

type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'best-selling';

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

  const products = useMemo(() => {
    const filtered = categoryProducts.filter((p) => {
      if (selectedType !== 'all' && p.productType !== selectedType) return false;
      if (inStockOnly && !p.inStock) return false;
      if (discountedOnly && !getDiscountPercent(p.pricePkr, p.oldPricePkr)) return false;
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
  }, [categoryProducts, selectedType, inStockOnly, discountedOnly, sortBy]);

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

  const priceMin =
    categoryProducts.length > 0 ? Math.min(...categoryProducts.map((p) => p.pricePkr)) : 0;
  const priceMax =
    categoryProducts.length > 0 ? Math.max(...categoryProducts.map((p) => p.pricePkr)) : 0;

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      {/* Category Header */}
      <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-8 lg:py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[#7A5B4C] flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-[#3B2117]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            {category?.parentCategory ? (
              <>
                <Link
                  href={`/category/${category.parentCategory.slug}`}
                  className="hover:text-[#3B2117]"
                >
                  {category.parentCategory.name}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            ) : (
              <>
                <Link href="/categories" className="hover:text-[#3B2117]">
                  Categories
                </Link>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span className="text-[#3B2117] font-semibold">
              {category?.name ?? 'Loading...'}
            </span>
          </nav>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3B2117]">
            {category?.name ?? 'Collection'}
          </h1>
          {(category?.description || category?.tagline) && (
            <p className="text-sm sm:text-base text-[#7A5B4C] max-w-2xl">
              {category.description || category.tagline}
            </p>
          )}
          {!loading && category && (
            <p className="text-xs font-medium text-[#7A5B4C] tabular-nums pt-0.5">
              {categoryProducts.length} {categoryProducts.length === 1 ? 'piece' : 'pieces'}
              {categoryProducts.length > 0 &&
                ` · From ${formatPkr(priceMin)} to ${formatPkr(priceMax)}`}
            </p>
          )}
        </div>
      </div>

      {/* Category Quick Strip */}
      <div className="bg-[#FFFDF9] border-b border-[#EAD8C6]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap shrink-0 transition-colors ${
                cat.slug === category?.slug
                  ? 'bg-[#5A2E1B] text-[#FFF8F1]'
                  : 'bg-[#FAF4ED] text-[#6D4E3F] hover:text-[#3B2117] hover:bg-[#F1DFD0]'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {(isBridalCategory ? bridalCatalogError : catalogError) && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-[#B94A3E]/35 bg-[#B94A3E]/10 px-4 py-3 text-sm text-[#8C2E24]"
          >
            The live product catalog could not be loaded: {isBridalCategory ? bridalCatalogError : catalogError}
          </p>
        )}

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7 pb-4 border-b border-[#EAD8C6]">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-[#7A5B4C] tabular-nums mr-1">
              Showing <span className="font-bold text-[#3B2117]">{products.length}</span>{' '}
              {products.length === 1 ? 'piece' : 'pieces'}
            </p>

            <select
              aria-label="Filter by product type"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as 'all' | ProductType)}
              className="h-9 px-3 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] rounded-xl text-[#3B2117]"
            >
              <option value="all">All Finishes</option>
              <option value="22K Gold">22K Gold</option>
              <option value="18K Gold">18K Gold</option>
              <option value="Polki & Kundan">Polki &amp; Kundan</option>
              <option value="Diamond & Gemstone">Diamond &amp; Gemstone</option>
              <option value="Pearl">Pearl</option>
              <option value="Fashion Jewelry">Fashion Jewellery</option>
            </select>

            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B2117] cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#5A2E1B]"
              />
              In Stock
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B2117] cursor-pointer">
              <input
                type="checkbox"
                checked={discountedOnly}
                onChange={(e) => setDiscountedOnly(e.target.checked)}
                className="accent-[#5A2E1B]"
              />
              On Sale
            </label>
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-[#7A5B4C] whitespace-nowrap">
              Audience:
              <select
                aria-label="Filter by audience"
                value={selectedGender}
                onChange={(event) =>
                updateGender(event.currentTarget.value as 'men' | 'women')
                }
                className="h-9 rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-xs font-medium text-[#3B2117]"
              >
                <option value="women">Women</option>
                <option value="men">Men</option>
              </select>
            </label>
            <label htmlFor="cat-sort" className="text-xs text-[#7A5B4C] whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="cat-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-9 px-3 text-xs sm:text-sm font-medium bg-[#FFFDF9] border border-[#EAD8C6] rounded-xl text-[#3B2117]"
            >
              <option value="best-selling">Popular</option>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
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
                }}
                className="px-5 py-2.5 bg-[#5A2E1B] text-[#FFF8F1] text-xs font-semibold rounded-full cursor-pointer"
              >
                Reset Category Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

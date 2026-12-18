'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { formatPkr, getDiscountPercent } from '@/data/catalog';
import { JEWELLERY_TYPE_OPTIONS } from '@/data/jewelleryTypes';
import { matchesStorefrontGenderFilter } from '@/lib/catalogRules';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import type { CategoryInfo, Product } from '@/types/store';
import { ProductCard } from '@/components/product/ProductCard';

type SortKey = 'best-selling' | 'featured' | 'newest' | 'price-asc' | 'price-desc';
type DiscountFilter = 'all' | 'discounted' | '10-plus';

interface PricePreset {
  id: string;
  label: string;
  min: number;
  max: number;
}

const PRICE_PRESETS: PricePreset[] = [
  { id: 'all', label: 'All Prices', min: 0, max: 1000000 },
  { id: 'under-1500', label: 'Rs. 0 – Rs. 1,500', min: 0, max: 1500 },
  { id: '1500-3000', label: 'Rs. 1,500 – Rs. 3,000', min: 1500, max: 3000 },
  { id: '3000-5000', label: 'Rs. 3,000 – Rs. 5,000', min: 3000, max: 5000 },
  { id: '5000-plus', label: 'Rs. 5,000+', min: 5000, max: 1000000 },
];

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const urlCategory = searchParams.get('category') ?? 'all';
  const urlSort = searchParams.get('sort') ?? '';
  const urlFilter = searchParams.get('filter') ?? '';
  const urlDiscount = searchParams.get('discount') ?? '';
  const queryGender = searchParams.get('gender')?.toLowerCase();
  const urlGender = queryGender === 'men' || queryGender === 'women' ? queryGender : 'all';

  const {
    hydrated,
    catalogLoading,
    catalogError,
    publishedProducts,
    newArrivalProducts,
    activeStoreCategories,
    activeCollections,
  } = useStorefrontCms();

  const [query, setQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory || 'all');
  const [selectedGender, setSelectedGender] = useState<'all' | 'men' | 'women'>(urlGender);
  const [selectedPricePreset, setSelectedPricePreset] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [newArrivalsOnly, setNewArrivalsOnly] = useState<boolean>(urlFilter === 'new');
  const [discountFilter, setDiscountFilter] = useState<DiscountFilter>(
    urlDiscount === 'discounted' || urlDiscount === '10-plus' ? urlDiscount : 'all'
  );
  const [sortBy, setSortBy] = useState<SortKey>(
    urlSort === 'popular' || urlSort === 'best-selling'
      ? 'best-selling'
      : urlFilter === 'new'
      ? 'newest'
      : 'best-selling'
  );
  const [page, setPage] = useState(1);
  const [showAllCats, setShowAllCats] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setQuery(urlQuery);
    setSelectedCategory(urlCategory || 'all');
    setSelectedGender(urlGender);
    setNewArrivalsOnly(urlFilter === 'new');
    setDiscountFilter(
      urlDiscount === 'discounted' || urlDiscount === '10-plus' ? urlDiscount : 'all'
    );
    if (urlSort === 'popular' || urlSort === 'best-selling') {
      setSortBy('best-selling');
    } else if (urlFilter === 'new') {
      setSortBy('newest');
    }
    setPage(1);
  }, [urlQuery, urlCategory, urlSort, urlFilter, urlDiscount, urlGender]);

  const allCategories: CategoryInfo[] = activeStoreCategories;
  const categories = allCategories.filter(
    (category) =>
      selectedGender === 'all' ||
      category.audience === (selectedGender === 'men' ? 'Men' : 'Women')
  );

  const bridalCollectionSlugs = useMemo(
    () =>
      new Set(
        activeCollections
          .filter((collection) => collection.isBridalCollection)
          .map((collection) => collection.slug)
      ),
    [activeCollections]
  );
  const sourceProducts: Product[] = newArrivalsOnly ? newArrivalProducts : publishedProducts;
  const catalogProducts = useMemo(
    () =>
      sourceProducts.filter((product) => {
        const assignments = product.collectionSlugs ?? [product.collection];
        const belongsToBridal = assignments.some((slug) => bridalCollectionSlugs.has(slug));
        const belongsToGeneral = assignments.some((slug) => !bridalCollectionSlugs.has(slug));
        return !belongsToBridal || belongsToGeneral;
      }),
    [sourceProducts, bridalCollectionSlugs]
  );

  const activePreset = useMemo(
    () => PRICE_PRESETS.find((p) => p.id === selectedPricePreset) ?? PRICE_PRESETS[0],
    [selectedPricePreset]
  );

  const filteredAll = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = catalogProducts.filter((p) => {
      if (!matchesStorefrontGenderFilter(p.gender, selectedGender)) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (
        selectedCategory !== 'all' &&
        p.category !== selectedCategory &&
        !p.secondaryCategories?.includes(selectedCategory) &&
        !p.jewelleryTypes?.includes(selectedCategory)
      ) {
        return false;
      }
      if (p.pricePkr < activePreset.min || p.pricePkr > activePreset.max) {
        return false;
      }
      if (inStockOnly && !p.inStock) return false;
      if (discountFilter !== 'all') {
        const pct = getDiscountPercent(p.pricePkr, p.oldPricePkr);
        if (!pct) return false;
        if (discountFilter === '10-plus' && pct < 10) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.releaseOrder - a.releaseOrder;
        case 'price-asc':
          return a.pricePkr - b.pricePkr;
        case 'price-desc':
          return b.pricePkr - a.pricePkr;
        case 'featured':
          return Number(b.featured) - Number(a.featured) || b.salesRank - a.salesRank;
        case 'best-selling':
        default:
          return b.salesRank - a.salesRank;
      }
    });
  }, [
    catalogProducts,
    query,
    selectedGender,
    selectedCategory,
    activePreset,
    inStockOnly,
    newArrivalsOnly,
    discountFilter,
    sortBy,
  ]);

  const pageSize = 12;
  const total = filteredAll.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const products = useMemo(
    () => filteredAll.slice((safePage - 1) * pageSize, safePage * pageSize),
    [filteredAll, safePage]
  );
  const loading = !hydrated || catalogLoading;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: catalogProducts.filter((product) =>
        matchesStorefrontGenderFilter(product.gender, selectedGender)
      ).length,
    };
    for (const c of categories) {
      counts[c.slug] = catalogProducts.filter(
        (p) =>
          matchesStorefrontGenderFilter(p.gender, selectedGender) &&
          (
            p.category === c.slug ||
            p.secondaryCategories?.includes(c.slug) ||
            p.jewelleryTypes?.includes(c.slug)
          )
      ).length;
    }
    return counts;
  }, [categories, catalogProducts, selectedGender]);

  const displayedCategories = showAllCats ? categories : categories.slice(0, 7);

  const activeFilterCount =
    Number(Boolean(query.trim())) +
    Number(selectedGender !== 'all') +
    Number(selectedCategory !== 'all') +
    Number(selectedPricePreset !== 'all') +
    Number(inStockOnly) +
    Number(newArrivalsOnly) +
    Number(discountFilter !== 'all');

  const clearAll = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedPricePreset('all');
    setInStockOnly(false);
    setNewArrivalsOnly(false);
    setDiscountFilter('all');
    setSortBy('best-selling');
    setPage(1);
    router.replace('/shop');
  };

  const updateGender = (gender: 'all' | 'men' | 'women') => {
    setSelectedGender(gender);
    setSelectedCategory('all');
    setPage(1);
    const params = new URLSearchParams(searchParams.toString());
    params.delete('category');
    if (gender === 'all') {
      params.delete('gender');
    } else {
      params.set('gender', gender);
    }
    const search = params.toString();
    router.replace(search ? `/shop?${search}` : '/shop', { scroll: false });
  };

  const pageHeading = useMemo(() => {
    if (selectedCategory !== 'all') {
      return (
        categories.find((c) => c.slug === selectedCategory)?.name ??
        JEWELLERY_TYPE_OPTIONS.find((type) => type.slug === selectedCategory)?.label ??
        'Collection'
      );
    }
    if (newArrivalsOnly) return 'New Arrivals';
    if (discountFilter !== 'all') return 'Sale Collection';
    if (urlSort === 'best-selling' || urlSort === 'popular') return 'Best Sellers';
    if (selectedGender === 'men') return "Men's Jewellery";
    if (selectedGender === 'women') return "Women's Jewellery";
    return 'All Jewellery';
  }, [selectedCategory, categories, newArrivalsOnly, discountFilter, urlSort, selectedGender]);

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      {/* Warm Cream Breadcrumb + Compact Header */}
      <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-6 sm:py-8">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#7A5B4C] flex items-center gap-2">
              <Link href="/" className="hover:text-[#3B2117]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#3B2117] font-semibold">All Jewellery</span>
            </nav>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2117]">
              {pageHeading}{' '}
              <span className="text-[#8C6D5D] font-normal text-xl sm:text-2xl tabular-nums">
                ({total})
              </span>
            </h1>
          </div>

          {/* Inline Quick Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#8C6D5D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search products..."
              className="w-full h-10 pl-10 pr-4 text-sm bg-[#FFFDF9] border border-[#E2CDB8] rounded-full text-[#3B2117] placeholder:text-[#8E7161] focus:border-[#5A2E1B] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {catalogError && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-[#B94A3E]/35 bg-[#B94A3E]/10 px-4 py-3 text-sm text-[#8C2E24]"
          >
            The live product catalog could not be loaded: {catalogError}
          </p>
        )}

        <nav aria-label="Jewellery types" className="mb-7 flex gap-2 overflow-x-auto pb-2">
          {JEWELLERY_TYPE_OPTIONS.map((type) => (
            <button
              key={type.slug}
              type="button"
              onClick={() => {
                setSelectedCategory(type.slug);
                setPage(1);
              }}
              aria-pressed={selectedCategory === type.slug}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === type.slug
                  ? 'border-[#5A2E1B] bg-[#5A2E1B] text-[#FFF8F1]'
                  : 'border-[#EAD8C6] bg-[#FFFDF9] text-[#5A3E31] hover:border-[#5A2E1B]'
              }`}
            >
              {type.label}
            </button>
          ))}
        </nav>

        {/* Mobile Filter Trigger */}
        <div className="lg:hidden mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFDF9] border border-[#EAD8C6] rounded-xl text-xs font-semibold text-[#3B2117] cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#5A2E1B]" />
            {mobileFiltersOpen ? 'Hide Filters' : 'Filters'}
            {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-[#5A2E1B] hover:underline cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Filter Sidebar matching reference UI */}
          <aside className={`lg:col-span-3 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-6 space-y-6 shadow-[0_8px_24px_-14px_rgba(59,33,23,0.14)]">
              {/* Categories List */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-[#3B2117]">
                  Shop by audience
                  <select
                    value={selectedGender}
                    onChange={(event) =>
                      updateGender(event.currentTarget.value as 'all' | 'men' | 'women')
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#EAD8C6] bg-white px-3 text-xs font-medium text-[#3B2117]"
                  >
                    <option value="all">Women &amp; Men</option>
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                  </select>
                </label>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#3B2117]">Categories</h2>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAll}
                      className="text-[11px] font-semibold text-[#7A5B4C] hover:text-[#5A2E1B] cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="space-y-2.5 text-[13px]">
                  <label className="flex items-center justify-between gap-2 cursor-pointer group">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="shop-category"
                        checked={selectedCategory === 'all'}
                        onChange={() => {
                          setSelectedCategory('all');
                          setPage(1);
                        }}
                        className="accent-[#5A2E1B] w-3.5 h-3.5"
                      />
                      <span
                        className={
                          selectedCategory === 'all'
                            ? 'font-semibold text-[#3B2117]'
                            : 'text-[#5A3E31] group-hover:text-[#3B2117]'
                        }
                      >
                        All Categories
                      </span>
                    </span>
                    <span className="text-xs text-[#8C6D5D] tabular-nums">
                      ({categoryCounts.all ?? catalogProducts.length})
                    </span>
                  </label>

                  {displayedCategories.map((cat) => (
                    <label
                      key={cat.slug}
                      className="flex items-center justify-between gap-2 cursor-pointer group"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="radio"
                          name="shop-category"
                          checked={selectedCategory === cat.slug}
                          onChange={() => {
                            setSelectedCategory(cat.slug);
                            setPage(1);
                          }}
                          className="accent-[#5A2E1B] w-3.5 h-3.5 shrink-0"
                        />
                        <span
                          className={`truncate ${
                            selectedCategory === cat.slug
                              ? 'font-semibold text-[#3B2117]'
                              : 'text-[#5A3E31] group-hover:text-[#3B2117]'
                          }`}
                        >
                          {cat.name}
                        </span>
                      </span>
                      <span className="text-xs text-[#8C6D5D] tabular-nums shrink-0">
                        ({categoryCounts[cat.slug] ?? 0})
                      </span>
                    </label>
                  ))}
                </div>

                {categories.length > 7 && (
                  <button
                    type="button"
                    onClick={() => setShowAllCats((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A2E1B] hover:underline pt-1 cursor-pointer"
                  >
                    <span>{showAllCats ? 'Less' : 'More'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        showAllCats ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              {/* Filter By Price */}
              <div className="pt-5 border-t border-[#EFE3D6] space-y-3">
                <h3 className="text-sm font-bold text-[#3B2117]">Filter By Price</h3>
                <div className="space-y-2 text-[13px]">
                  {PRICE_PRESETS.map((preset) => (
                    <label
                      key={preset.id}
                      className="flex items-center gap-2.5 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="price-preset"
                        checked={selectedPricePreset === preset.id}
                        onChange={() => {
                          setSelectedPricePreset(preset.id);
                          setPage(1);
                        }}
                        className="accent-[#5A2E1B] w-3.5 h-3.5"
                      />
                      <span
                        className={`tabular-nums ${
                          selectedPricePreset === preset.id
                            ? 'font-semibold text-[#3B2117]'
                            : 'text-[#5A3E31] group-hover:text-[#3B2117]'
                        }`}
                      >
                        {preset.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Quick Collection Toggles */}
              <div className="pt-5 border-t border-[#EFE3D6] space-y-2.5">
                <h3 className="text-sm font-bold text-[#3B2117]">Collection Edits</h3>
                <label className="flex items-center gap-2.5 text-[13px] text-[#5A3E31] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newArrivalsOnly}
                    onChange={(e) => {
                      setNewArrivalsOnly(e.target.checked);
                      setPage(1);
                    }}
                    className="accent-[#5A2E1B] rounded"
                  />
                  <span>New Arrivals Only</span>
                </label>
                <label className="flex items-center gap-2.5 text-[13px] text-[#5A3E31] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={discountFilter !== 'all'}
                    onChange={(e) => {
                      setDiscountFilter(e.target.checked ? 'discounted' : 'all');
                      setPage(1);
                    }}
                    className="accent-[#5A2E1B] rounded"
                  />
                  <span>Special Sale Offers</span>
                </label>
                <label className="flex items-center gap-2.5 text-[13px] text-[#5A3E31] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => {
                      setInStockOnly(e.target.checked);
                      setPage(1);
                    }}
                    className="accent-[#5A2E1B] rounded"
                  />
                  <span>Ready to Ship (In Stock)</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* Top Bar: All Products (N) + Sort by: Popular */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EAD8C6]">
              <p className="text-sm text-[#7A5B4C] tabular-nums">
                Showing <span className="font-bold text-[#3B2117]">{products.length}</span> of{' '}
                <span className="font-semibold text-[#3B2117]">{total}</span> pieces
              </p>

              <div className="flex items-center gap-2.5">
                <label htmlFor="sort-select" className="text-xs font-medium text-[#7A5B4C]">
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortKey);
                    setPage(1);
                  }}
                  className="h-9 px-3.5 text-xs sm:text-sm font-medium bg-[#FFFDF9] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none cursor-pointer"
                >
                  <option value="best-selling">Popular</option>
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {query.trim() && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    Search: &ldquo;{query}&rdquo; <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {selectedCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    {categories.find((c) => c.slug === selectedCategory)?.name ?? selectedCategory}{' '}
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {selectedPricePreset !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedPricePreset('all')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    {activePreset.label} <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {newArrivalsOnly && (
                  <button
                    type="button"
                    onClick={() => setNewArrivalsOnly(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    New Arrivals <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {discountFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setDiscountFilter('all')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    On Sale <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-[340px] bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl animate-pulse"
                  />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-12 text-center space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                  No pieces matched your filters
                </h2>
                <p className="text-sm text-[#7A5B4C] max-w-md mx-auto">
                  Try widening your price range or clearing a category filter to discover more starry pieces.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-6 py-2.5 bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] text-sm font-semibold rounded-full transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="pt-6 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="h-9 px-3.5 inline-flex items-center gap-1 text-xs font-semibold bg-[#FFFDF9] border border-[#EAD8C6] rounded-xl text-[#3B2117] disabled:opacity-40 cursor-pointer hover:border-[#5A2E1B]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </button>
                    <span className="text-xs font-medium text-[#7A5B4C] tabular-nums">
                      Page {page} of {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="h-9 px-3.5 inline-flex items-center gap-1 text-xs font-semibold bg-[#FFFDF9] border border-[#EAD8C6] rounded-xl text-[#3B2117] disabled:opacity-40 cursor-pointer hover:border-[#5A2E1B]"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFF8F1] flex items-center justify-center text-sm text-[#7A5B4C]">
          Loading starry Jewels &amp; Accessories catalog...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

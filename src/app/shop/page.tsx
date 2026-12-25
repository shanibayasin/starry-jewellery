'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowDownUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Columns3,
  Columns4,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { formatPkr, getDiscountPercent } from '@/data/catalog';
import { JEWELLERY_TYPE_OPTIONS } from '@/data/jewelleryTypes';
import { matchesStorefrontGenderFilter } from '@/lib/catalogRules';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import type { CategoryInfo, Product } from '@/types/store';
import { ProductCard } from '@/components/product/ProductCard';

type SortKey = 'best-selling' | 'featured' | 'newest' | 'price-asc' | 'price-desc';
type DiscountFilter = 'all' | 'discounted' | '10-plus';
type AvailabilityFilter = 'all' | 'in-stock' | 'out-of-stock';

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

const PRODUCT_TYPE_OPTIONS: readonly Product['productType'][] = [
  '22K Gold',
  '18K Gold',
  'Polki & Kundan',
  'Diamond & Gemstone',
  'Pearl',
  'Fashion Jewelry',
];

function getSortKey(value: string, filter: string): SortKey {
  if (value === 'popular') return 'best-selling';
  if (
    value === 'best-selling' ||
    value === 'featured' ||
    value === 'newest' ||
    value === 'price-asc' ||
    value === 'price-desc'
  ) {
    return value;
  }
  return 'featured';
}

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
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [selectedProductType, setSelectedProductType] = useState<
    'all' | Product['productType']
  >('all');
  const [newArrivalsOnly, setNewArrivalsOnly] = useState<boolean>(urlFilter === 'new');
  const [discountFilter, setDiscountFilter] = useState<DiscountFilter>(
    urlDiscount === 'discounted' || urlDiscount === '10-plus' ? urlDiscount : 'all'
  );
  const [sortBy, setSortBy] = useState<SortKey>(getSortKey(urlSort, urlFilter));
  const [page, setPage] = useState(1);
  const [showAllCats, setShowAllCats] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [gridColumns, setGridColumns] = useState<2 | 3 | 4>(4);

  useEffect(() => {
    setQuery(urlQuery);
    setSelectedCategory(urlCategory || 'all');
    setSelectedGender(urlGender);
    setNewArrivalsOnly(urlFilter === 'new');
    setDiscountFilter(
      urlDiscount === 'discounted' || urlDiscount === '10-plus' ? urlDiscount : 'all'
    );
    setSortBy(getSortKey(urlSort, urlFilter));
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
      if (selectedProductType !== 'all' && p.productType !== selectedProductType) {
        return false;
      }
      if (p.pricePkr < activePreset.min || p.pricePkr > activePreset.max) {
        return false;
      }
      if (availability === 'in-stock' && !p.inStock) return false;
      if (availability === 'out-of-stock' && p.inStock) return false;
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
    selectedProductType,
    activePreset,
    availability,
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
  const productGridColumnsClass =
    gridColumns === 2
      ? 'lg:grid-cols-2'
      : gridColumns === 3
        ? 'lg:grid-cols-3'
        : 'lg:grid-cols-4';

  const activeFilterCount =
    Number(Boolean(query.trim())) +
    Number(selectedGender !== 'all') +
    Number(selectedCategory !== 'all') +
    Number(selectedPricePreset !== 'all') +
    Number(availability !== 'all') +
    Number(selectedProductType !== 'all') +
    Number(discountFilter !== 'all');

  const clearAll = () => {
    const keepNewArrivals = urlFilter === 'new';
    setQuery('');
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedPricePreset('all');
    setAvailability('all');
    setSelectedProductType('all');
    setNewArrivalsOnly(keepNewArrivals);
    setDiscountFilter('all');
    setSortBy(keepNewArrivals ? 'featured' : 'best-selling');
    setPage(1);
    router.replace(keepNewArrivals ? '/shop?filter=new' : '/shop');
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
  const catalogHeading = pageHeading === 'All Jewellery' ? 'all products' : pageHeading;

  return (
    <div className={`${newArrivalsOnly ? 'bg-[#FAF7EF]' : 'bg-white'} min-h-screen`}>
      {newArrivalsOnly ? (
        <section className="bg-transparent">
          <div className="mx-auto max-w-[1200px] px-4 pb-4 pt-3 text-center sm:px-6 sm:pb-5 sm:pt-4 lg:px-8 lg:pb-1 lg:pt-5">
            <nav
              aria-label="Breadcrumb"
              className="mb-3 flex items-center gap-2 text-left text-[11px] text-[#716B64] lg:text-xs"
            >
              <Link href="/" className="hover:text-[#292521]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#292521]">New Arrivals</span>
            </nav>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6C5842]">
              Fresh finds. New obsessions.
            </p>
            <h1 className="mt-2 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-[#292521] sm:text-[44px] lg:text-[72px]">
              New Arrivals{' '}
              <span className="mt-0.5 block whitespace-nowrap font-script text-[0.98em] font-normal text-[#C6A15B] min-[480px]:ml-2 min-[480px]:mt-0 min-[480px]:inline lg:text-[0.74em]">
                Collection
              </span>
            </h1>
            <p className="mx-auto mt-2.5 max-w-[620px] text-[13px] leading-[1.5] text-[#625D55] sm:text-sm">
              Be the first to explore what&apos;s new at Starry Jewellery. Discover fresh
              jewellery designs, modern essentials and statement styles to refresh your
              collection.
            </p>
            <div className="mx-auto mt-7 flex max-w-[500px] flex-wrap justify-center gap-x-8 gap-y-7 text-[11px] font-medium text-[#292521] sm:text-xs">
              {[
                'Just Landed',
                'Fresh Finds',
                'New Statements',
                'Everyday Essentials',
                'Everyday Chic',
                'Office Edit',
                'Party Ready',
                'Wedding Season',
              ].map((label) => (
                <span
                  key={label}
                  className="whitespace-nowrap transition-colors hover:text-[#C6A15B]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-white">
          <div className="mx-auto max-w-[1920px] px-4 pb-10 pt-8 sm:px-8 sm:pt-10 lg:px-[60px] lg:pb-[84px] lg:pt-12">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#716B64]">
              <Link href="/" className="hover:text-[#292521]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#292521]">{catalogHeading}</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F36]">
              THE STARRY COLLECTION
            </p>
            <h1 className="mt-5 font-sans text-4xl font-medium leading-none tracking-[-0.055em] text-[#292521] sm:text-5xl lg:text-[48px]">
              {catalogHeading}
            </h1>
            <div className="mt-7 flex flex-wrap gap-3 sm:gap-3.5">
              {[
                { id: 'new-arrivals', label: 'New arrivals' },
                { id: 'best-sellers', label: 'Best sellers' },
                { id: 'earrings', label: 'Earrings' },
                { id: 'necklace-sets', label: 'Necklace sets' },
                { id: 'bangles', label: 'Bangles' },
                { id: 'bridal', label: 'Bridal' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedGender('all');
                    setSelectedPricePreset('all');
                    setAvailability('all');
                    setSelectedProductType('all');
                    setDiscountFilter('all');
                    setPage(1);

                    if (item.id === 'new-arrivals') {
                      setNewArrivalsOnly(true);
                      setSelectedCategory('all');
                      setSortBy('featured');
                      router.replace('/shop?filter=new');
                    } else if (item.id === 'best-sellers') {
                      setNewArrivalsOnly(false);
                      setSelectedCategory('all');
                      setSortBy('best-selling');
                      router.replace('/shop?sort=best-selling');
                    } else if (item.id === 'bridal') {
                      setNewArrivalsOnly(false);
                      setSelectedCategory('all');
                      setSortBy('featured');
                      router.push('/collections/bridal');
                    } else {
                      const categorySlug =
                        item.id === 'necklace-sets' ? 'jewelry-sets' : item.id;
                      const match =
                        categories.find((category) => category.slug === categorySlug) ??
                        categories.find((category) => {
                          const normalizedName = category.name.toLowerCase();
                          return item.id === 'necklace-sets'
                            ? ['jewellery sets', 'jewelry sets'].includes(normalizedName) ||
                                (normalizedName.includes('necklace') &&
                                  normalizedName.includes('set'))
                            : `${category.slug} ${normalizedName}`.includes(
                                item.id.split('-')[0].replace(/s$/, '')
                              );
                        });
                      const selectedSlug = match?.slug ?? categorySlug;
                      setNewArrivalsOnly(false);
                      setSelectedCategory(selectedSlug);
                      setSortBy('featured');
                      router.replace(`/shop?category=${encodeURIComponent(selectedSlug)}`);
                    }
                  }}
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-[#E5DED3] bg-[#FFFEFA] px-5 text-sm text-[#292521] transition-colors hover:border-[#C6A15B] hover:text-[#8E6F36] sm:min-h-[66px] sm:px-7 sm:text-base"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className={newArrivalsOnly
        ? 'mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8'
        : 'mx-auto max-w-[1920px] px-4 pb-12 sm:px-6 lg:px-8'}>
        {catalogError && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-[#B94A3E]/35 bg-[#B94A3E]/10 px-4 py-3 text-sm text-[#8C2E24]"
          >
            The live product catalog could not be loaded: {catalogError}
          </p>
        )}

        <div className={`grid grid-cols-1 gap-7 items-start ${newArrivalsOnly ? '' : 'lg:grid-cols-12'}`}>
          <div
            className={`${newArrivalsOnly ? 'lg:col-span-full' : 'lg:col-span-12'} flex min-h-[58px] flex-nowrap items-center gap-x-4 border-y border-[#DED7C9] bg-white px-3 sm:gap-x-6 sm:px-5`}
          >
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((open) => !open)}
              aria-expanded={mobileFiltersOpen}
              aria-controls={newArrivalsOnly ? 'new-arrival-filters' : 'shop-mobile-filters'}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#292521] transition-colors hover:text-[#8E6F36]"
            >
              <SlidersHorizontal className="h-[18px] w-[18px]" strokeWidth={2} />
              Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
              <ArrowDownUp
                className="h-4 w-4 shrink-0 text-[#292521]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-[#292521]">Sort</span>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as SortKey);
                  setPage(1);
                }}
                aria-label="Sort products"
                className="h-9 cursor-pointer border-0 bg-transparent px-0 text-sm font-medium text-[#292521] focus:outline-none sm:px-1"
              >
                <option value="featured">Featured</option>
                <option value="best-selling">Best selling</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <span className="ml-auto shrink-0 text-xs tabular-nums text-[#6F5A50] sm:mr-3">
              {total} Results
            </span>
            <div role="group" aria-label="Product layout" className="hidden items-center gap-1 sm:flex">
              {[
                { columns: 2 as const, Icon: Columns2 },
                { columns: 3 as const, Icon: Columns3 },
                { columns: 4 as const, Icon: Columns4 },
              ].map(({ columns, Icon }) => (
                <button
                  key={columns}
                  type="button"
                  onClick={() => setGridColumns(columns)}
                  aria-label={`Show ${columns} columns`}
                  aria-pressed={gridColumns === columns}
                  className={`inline-flex h-9 w-9 items-center justify-center transition-colors ${
                    gridColumns === columns
                      ? 'text-[#292521]'
                      : 'text-[#C9C7C3] hover:text-[#716B64]'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </button>
              ))}
            </div>
          </div>

          {/* Left Filter Sidebar matching reference UI */}
          {!newArrivalsOnly && (
          <aside
            id="shop-mobile-filters"
            className={`lg:col-span-3 ${mobileFiltersOpen ? 'block' : 'hidden'}`}
          >
            <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-6 space-y-6 shadow-[0_8px_24px_-14px_rgba(59,33,23,0.14)]">
              <label className="block text-xs font-semibold text-[#3B2117]">
                Search products
                <input
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search jewellery..."
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#EAD8C6] bg-white px-3 text-sm font-normal text-[#3B2117] placeholder:text-[#8C6D5D]"
                />
              </label>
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
                    checked={availability === 'in-stock'}
                    onChange={(e) => {
                      setAvailability(e.target.checked ? 'in-stock' : 'all');
                      setPage(1);
                    }}
                    className="accent-[#5A2E1B] rounded"
                  />
                  <span>Ready to Ship (In Stock)</span>
                </label>
              </div>
            </div>
          </aside>
          )}

          {/* Right Product Grid Area */}
          <div
            className={`${newArrivalsOnly ? '' : mobileFiltersOpen ? 'lg:col-span-9' : 'lg:col-span-12'} ${newArrivalsOnly ? '' : 'space-y-6'}`}
          >
            {newArrivalsOnly && (
              <div
                id="new-arrival-filters"
                hidden={!mobileFiltersOpen}
                className={`${mobileFiltersOpen ? 'grid' : 'hidden'} gap-3 border-b border-[#EAD8C6] pb-5 pt-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6`}
              >
                <label className="text-xs font-medium text-[#5A3E31]">
                  Audience
                  <select
                    value={selectedGender}
                    onChange={(event) =>
                      updateGender(event.currentTarget.value as 'all' | 'men' | 'women')
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-xs"
                  >
                    <option value="all">All</option>
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                  </select>
                </label>
                <label className="text-xs font-medium text-[#5A3E31]">
                  Category
                  <select
                    value={selectedCategory}
                    onChange={(event) => {
                      setSelectedCategory(event.currentTarget.value);
                      setPage(1);
                    }}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-xs"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((category) => (
                      <option key={category.slug} value={category.slug}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-medium text-[#5A3E31]">
                  Product type
                  <select
                    value={selectedProductType}
                    onChange={(event) => {
                      setSelectedProductType(
                        event.currentTarget.value as 'all' | Product['productType']
                      );
                      setPage(1);
                    }}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-xs"
                  >
                    <option value="all">All types</option>
                    {PRODUCT_TYPE_OPTIONS.map((productType) => (
                      <option key={productType} value={productType}>
                        {productType}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-medium text-[#5A3E31]">
                  Price
                  <select
                    value={selectedPricePreset}
                    onChange={(event) => {
                      setSelectedPricePreset(event.currentTarget.value);
                      setPage(1);
                    }}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-xs"
                  >
                    {PRICE_PRESETS.map((preset) => (
                      <option key={preset.id} value={preset.id}>{preset.label}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-medium text-[#5A3E31]">
                  Availability
                  <select
                    value={availability}
                    onChange={(event) => {
                      setAvailability(event.currentTarget.value as AvailabilityFilter);
                      setPage(1);
                    }}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-xs"
                  >
                    <option value="all">Any availability</option>
                    <option value="in-stock">In stock</option>
                    <option value="out-of-stock">Out of stock</option>
                  </select>
                </label>
                <label className="flex h-full items-end gap-2 pb-2 text-xs font-medium text-[#5A3E31]">
                  <input
                    type="checkbox"
                    checked={discountFilter !== 'all'}
                    onChange={(event) => {
                      setDiscountFilter(event.currentTarget.checked ? 'discounted' : 'all');
                      setPage(1);
                    }}
                    className="accent-[#5A2E1B]"
                  />
                  Special sale offers
                </label>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="h-10 self-end text-left text-xs font-semibold text-[#7A5B4C] underline underline-offset-4 hover:text-[#3B2117]"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}

            {/* Active Filter Chips */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {query.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    Search: &ldquo;{query}&rdquo; <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {selectedCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    {categories.find((c) => c.slug === selectedCategory)?.name ?? selectedCategory}{' '}
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {selectedGender !== 'all' && (
                  <button
                    type="button"
                    onClick={() => updateGender('all')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    {selectedGender === 'men' ? 'Men' : 'Women'} <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {selectedProductType !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProductType('all');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    {selectedProductType} <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {selectedPricePreset !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPricePreset('all');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    {activePreset.label} <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {availability !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setAvailability('all');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    {availability === 'in-stock' ? 'In stock' : 'Out of stock'}{' '}
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {discountFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setDiscountFilter('all');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FFFDF9] border border-[#EAD8C6] px-3 py-1.5 rounded-full text-[#3B2117] hover:border-[#5A2E1B] cursor-pointer"
                  >
                    On Sale <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {loading ? (
              <div className={`grid grid-cols-2 gap-5 sm:gap-6 ${newArrivalsOnly ? 'mt-4 lg:mt-5 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10' : productGridColumnsClass}`}>
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl animate-pulse ${
                      newArrivalsOnly ? 'aspect-[4/5]' : 'aspect-square'
                    }`}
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
                <div className={`grid grid-cols-2 gap-5 sm:gap-6 ${newArrivalsOnly ? 'mt-4 lg:mt-5 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10' : productGridColumnsClass}`}>
                  {products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      presentation={newArrivalsOnly ? 'newArrival' : 'default'}
                      eager={newArrivalsOnly && index < 4}
                      priority={newArrivalsOnly && index === 0}
                    />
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

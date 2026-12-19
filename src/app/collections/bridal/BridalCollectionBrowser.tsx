'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ArrowDownUp, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import {
  hasBridalJewelleryStyle,
  hasBridalWeddingOccasion,
} from '@/lib/bridalCatalog';
import type { StoreCollection } from '@/services/collectionService';
import type { CategoryInfo, Product } from '@/types/store';

type BridalSort = 'featured' | 'newest' | 'price-asc' | 'price-desc';
const WEDDING_OCCASION_ORDER = ['mehndi', 'nikkah', 'barat', 'walima', 'engagement', 'reception'];

export function BridalCollectionBrowser({
  banner,
  collections,
  styles,
  rootSlug,
  initialProducts,
  catalogError,
}: {
  banner: { image: string; name: string; description: string };
  collections: StoreCollection[];
  styles: CategoryInfo[];
  rootSlug: string;
  initialProducts: Product[];
  catalogError?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedOccasion = searchParams.get('occasion') ?? 'all';
  const selectedStyle = searchParams.get('style') ?? 'all';
  const minPrice = searchParams.get('minPrice') ?? '';
  const maxPrice = searchParams.get('maxPrice') ?? '';
  const sortValue = searchParams.get('sort');
  const sortBy: BridalSort =
    sortValue === 'newest' || sortValue === 'price-asc' || sortValue === 'price-desc'
      ? sortValue
      : 'featured';
  const featuredOnly = searchParams.get('featured') === 'true';
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const occasions = useMemo(
    () =>
      collections
        .filter((collection) => collection.isWeddingOccasion && collection.isActive)
        .sort((left, right) => {
          const leftSlug = left.slug.replace(/-collection$/i, '').toLowerCase();
          const rightSlug = right.slug.replace(/-collection$/i, '').toLowerCase();
          const leftPosition = WEDDING_OCCASION_ORDER.indexOf(
            leftSlug === 'baraat' ? 'barat' : leftSlug
          );
          const rightPosition = WEDDING_OCCASION_ORDER.indexOf(
            rightSlug === 'baraat' ? 'barat' : rightSlug
          );
          if (leftPosition === -1 && rightPosition === -1) {
            return left.displayOrder - right.displayOrder;
          }
          if (leftPosition === -1) return 1;
          if (rightPosition === -1) return -1;
          return leftPosition - rightPosition;
        }),
    [collections]
  );
  const selectedOccasionProductIds = useMemo(
    () => occasions.find((occasion) => occasion.slug === selectedOccasion)?.productIds ?? [],
    [occasions, selectedOccasion]
  );
  const bridalProducts = useMemo(
    () =>
      initialProducts.filter(
        (product) =>
          product.isActive &&
          (product.collection === rootSlug || product.collectionSlugs?.includes(rootSlug))
      ),
    [initialProducts, rootSlug]
  );
  const highestPrice = useMemo(
    () =>
      bridalProducts.reduce(
        (highest, product) =>
          Math.max(highest, product.discountPrice ?? product.pricePkr),
        0
      ),
    [bridalProducts]
  );
  const filteredProducts = useMemo(() => {
    const filtered = bridalProducts.filter((product) => {
      if (
        selectedOccasion !== 'all' &&
        !hasBridalWeddingOccasion(
          product,
          selectedOccasion,
          selectedOccasionProductIds
        )
      ) {
        return false;
      }
      if (
        selectedStyle !== 'all' &&
        !hasBridalJewelleryStyle(product, selectedStyle)
      ) {
        return false;
      }
      if (featuredOnly && !product.isFeatured) return false;
      const price = product.discountPrice ?? product.pricePkr;
      if (minPrice !== '' && price < Number(minPrice)) return false;
      if (maxPrice !== '' && price > Number(maxPrice)) return false;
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
          return Number(right.isFeatured) - Number(left.isFeatured) ||
            right.salesRank - left.salesRank;
      }
    });
  }, [
    bridalProducts,
    featuredOnly,
    maxPrice,
    minPrice,
    selectedOccasionProductIds,
    selectedOccasion,
    selectedStyle,
    sortBy,
  ]);
  const hasActiveFilters =
    selectedOccasion !== 'all' ||
    selectedStyle !== 'all' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    featuredOnly;
  const hasPillFilter = selectedOccasion !== 'all' || selectedStyle !== 'all';
  const displayedProducts = hasPillFilter
    ? filteredProducts.slice(0, 5)
    : filteredProducts;

  function showProducts() {
    document.getElementById('bridal-products')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  function updateFilters(updates: Record<string, string | null>) {
    const nextParams = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (
        value === null ||
        value === '' ||
        value === 'all' ||
        (key === 'sort' && value === 'featured')
      ) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    }
    const query = nextParams.toString();
    router.replace(`${pathname}${query ? `?${query}` : ''}`, { scroll: false });
  }

  function selectOccasion(slug: string) {
    updateFilters({ occasion: slug });
    showProducts();
  }

  function selectStyle(slug: string) {
    updateFilters({ style: slug });
    showProducts();
  }

  function resetPriceFilter() {
    updateFilters({ minPrice: null, maxPrice: null });
  }

  function clearFilters() {
    updateFilters({
      occasion: null,
      style: null,
      minPrice: null,
      maxPrice: null,
      featured: null,
    });
  }

  return (
    <div className="min-h-screen bg-[#FFF8F1]">
      <section className="relative isolate w-full overflow-hidden border-b border-[#E8DCCB] bg-[#FBF7F0]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <LuxuryImage
            src={banner.image}
            alt=""
            objectPosition="center 42%"
            className="h-full w-full object-cover opacity-75"
            loading="eager"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#FFFCF6]/20 via-[#FFFCF6]/38 to-[#FFF8F1]/58"
        />
        <div className="relative z-20 mx-auto flex min-h-[420px] max-w-[1560px] flex-col px-4 pb-5 pt-5 sm:px-6 sm:pb-6 lg:min-h-[438px] lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#766457]">
            <Link href="/" className="transition-colors hover:text-[#5A2E1B]">Home</Link>
            <span className="mx-2 text-[#A77C3C]">/</span>
            <span>{banner.name}</span>
          </nav>
          <div className="flex flex-1 flex-col items-center justify-center py-6 text-center sm:py-7">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8B622C]">
              The Starry Collection
            </p>
            <h1 className="font-serif text-[42px] font-normal leading-[1.05] tracking-[-0.025em] text-[#271F1A] sm:text-6xl lg:text-[76px]">
              {banner.name}{' '}
              <span
                className="inline-block text-[0.9em] font-normal text-[#B88642]"
                style={{ fontFamily: 'var(--font-alex-brush)' }}
              >
                Collection
              </span>
            </h1>
            <p className="mt-4 max-w-[760px] text-sm leading-6 text-[#66574B] sm:text-base sm:leading-[1.55]">
              {banner.description}
            </p>
          </div>
          <div className="space-y-1.5 pb-1">
            <div
              role="group"
              aria-label="Jewellery styles"
              className="flex min-w-0 flex-nowrap justify-start gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center sm:gap-3"
            >
              {styles.map((style) => (
                <button
                  key={style.id ?? style.slug}
                  type="button"
                  onClick={() =>
                    selectStyle(selectedStyle === style.slug ? 'all' : style.slug)
                  }
                  aria-pressed={selectedStyle === style.slug}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs transition-colors sm:px-4 sm:text-sm ${
                    selectedStyle === style.slug
                      ? 'bg-[#E8D4AF] font-semibold text-[#3B2117]'
                      : 'bg-[#FFFCF6]/55 text-[#5F4A3F] backdrop-blur-sm hover:bg-[#FFFCF6]/80'
                  }`}
                >
                  {style.name}
                </button>
              ))}
            </div>
            <div
              role="group"
              aria-label="Wedding occasions"
              className="flex min-w-0 flex-nowrap justify-start gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center sm:gap-3"
            >
              {occasions.map((occasion) => (
                <button
                  key={occasion.id}
                  type="button"
                  onClick={() =>
                    selectOccasion(
                      selectedOccasion === occasion.slug ? 'all' : occasion.slug
                    )
                  }
                  aria-pressed={selectedOccasion === occasion.slug}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs transition-colors sm:px-4 sm:text-sm ${
                    selectedOccasion === occasion.slug
                      ? 'bg-[#E8D4AF] font-semibold text-[#3B2117]'
                      : 'bg-[#FFFCF6]/55 text-[#5F4A3F] backdrop-blur-sm hover:bg-[#FFFCF6]/80'
                  }`}
                >
                  {occasion.name.replace(/\s+Collection$/i, '')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="bridal-products"
        className="mx-auto max-w-[1560px] scroll-mt-4 px-4 pb-12 sm:px-6 lg:px-8"
      >
        <div className="flex min-h-[58px] items-center justify-between border-y border-[#E8DCCB] bg-[#FFFCF8]/90 px-2 sm:px-5">
          <div className="flex items-center gap-4 sm:gap-7">
            <div className="relative">
              <button
                type="button"
                onClick={() => setFilterOpen((current) => !current)}
                aria-expanded={filterOpen}
                aria-controls="bridal-filter-panel"
                className={`inline-flex items-center gap-2 py-3 text-sm font-semibold transition-colors ${
                  filterOpen ? 'text-[#9A7138]' : 'text-[#3B2117] hover:text-[#9A7138]'
                }`}
              >
                <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                Filter
              </button>
              {filterOpen && (
                <div
                  id="bridal-filter-panel"
                  className="absolute left-0 top-full z-40 mt-2 w-[min(525px,calc(100vw-2rem))] border border-[#D8C8BF] bg-[#F8ECE6] shadow-[0_8px_24px_rgba(54,34,25,0.14)]"
                >
                  <div className="flex min-h-[84px] items-center justify-between gap-4 border-b border-[#D0C1B8] px-5 sm:px-[30px]">
                    <p className="text-sm font-semibold tracking-wide text-[#514741] sm:text-base">
                      The highest price is Rs.
                      {highestPrice.toLocaleString('en-PK', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <button
                      type="button"
                      onClick={resetPriceFilter}
                      className="shrink-0 text-sm font-semibold text-[#3F3935] underline underline-offset-4 hover:text-[#9A7138]"
                    >
                      Reset
                    </button>
                  </div>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3 px-5 py-5 sm:px-[30px]">
                    <span className="text-base font-semibold text-[#514741] sm:text-xl">Rs</span>
                    <input
                      type="number"
                      min="0"
                      value={minPrice}
                      onChange={(event) => updateFilters({ minPrice: event.target.value })}
                      aria-label="Minimum price"
                      placeholder="From"
                      className="h-[58px] min-w-0 border border-[#91857E] bg-transparent px-3 text-sm font-medium text-[#514741] outline-none placeholder:text-[#655B56] focus:border-[#9A7138] sm:h-[70px] sm:px-5 sm:text-base"
                    />
                    <span className="text-base font-semibold text-[#514741] sm:text-xl">Rs</span>
                    <input
                      type="number"
                      min="0"
                      value={maxPrice}
                      onChange={(event) => updateFilters({ maxPrice: event.target.value })}
                      aria-label="Maximum price"
                      placeholder="To"
                      className="h-[58px] min-w-0 border border-[#91857E] bg-transparent px-3 text-sm font-medium text-[#514741] outline-none placeholder:text-[#655B56] focus:border-[#9A7138] sm:h-[70px] sm:px-5 sm:text-base"
                    />
                  </div>
                </div>
              )}
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setSortOpen((current) => !current)}
                aria-expanded={sortOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-2 py-3 text-sm font-semibold transition-colors ${
                  sortOpen ? 'text-[#9A7138]' : 'text-[#3B2117] hover:text-[#9A7138]'
                }`}
              >
                <ArrowDownUp className="h-5 w-5" aria-hidden="true" />
                Sort
              </button>
              {sortOpen && (
                <div
                  role="menu"
                  aria-label="Sort Bridal products"
                  className="absolute left-0 top-full z-30 mt-1 min-w-48 rounded-lg border border-[#E8DCCB] bg-[#FFFCF8] p-1.5 shadow-lg"
                >
                  {([
                    ['featured', 'Featured first'],
                    ['newest', 'Newest'],
                    ['price-asc', 'Price: Low to High'],
                    ['price-desc', 'Price: High to Low'],
                  ] as const).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      role="menuitemradio"
                      aria-checked={sortBy === value}
                      onClick={() => {
                        updateFilters({ sort: value });
                        setSortOpen(false);
                      }}
                      className={`block w-full rounded-md px-3 py-2 text-left text-xs ${
                        sortBy === value
                          ? 'bg-[#F3E4CD] font-semibold text-[#4F2E1B]'
                          : 'text-[#5A3E31] hover:bg-[#F7F1E6]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => updateFilters({ featured: featuredOnly ? null : 'true' })}
              aria-pressed={featuredOnly}
              className={`py-3 text-sm font-semibold transition-colors ${
                featuredOnly
                  ? 'text-[#9A7138] underline decoration-[#D8B878] decoration-2 underline-offset-4'
                  : 'text-[#3B2117] hover:text-[#9A7138]'
              }`}
            >
              Featured
            </button>
          </div>
          <span className="shrink-0 text-xs text-[#806B5C]">
            {hasPillFilter && filteredProducts.length > displayedProducts.length
              ? `${displayedProducts.length} shown of ${filteredProducts.length} matching`
              : `${displayedProducts.length} Results`}
          </span>
        </div>

        {catalogError ? (
          <p role="alert" className="mt-12 rounded-xl border border-red-200 bg-white p-6 text-sm text-red-800">
            {catalogError}
          </p>
        ) : displayedProducts.length ? (
          <div className="mt-12 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-xl border border-[#E5D8C6] bg-white p-8 text-center">
            <Sparkles className="mx-auto h-7 w-7 text-[#B6914B]" aria-hidden="true" />
            <p className="mt-3 font-serif text-xl font-semibold text-[#3B2117]">
              {bridalProducts.length === 0
                ? 'The Bridal collection is being prepared'
                : 'No Bridal products match these filters'}
            </p>
            <p className="mt-2 text-sm text-[#67574B]">
              {bridalProducts.length === 0
                ? 'Please visit again soon to explore the latest designs.'
                : 'Try another occasion or jewellery style, or clear your filters to browse all products.'}
            </p>
            {hasActiveFilters && bridalProducts.length > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-full border border-[#B88642] px-5 py-2 text-sm font-semibold text-[#6A4526] transition-colors hover:bg-[#FFF8F1]"
              >
                Clear filters and show all products
              </button>
            )}
          </div>
        )}

        <section
          aria-labelledby="bridal-seo-heading"
          className="mt-20 border-t border-[#E8DCCB] pt-10 sm:mt-24 sm:pt-14"
        >
          <div className="max-w-[1500px]">
            <h2
                id="bridal-seo-heading"
                className="font-serif text-3xl font-medium tracking-tight text-[#271F1A] sm:text-4xl lg:text-5xl"
            >
                Bridal Jewellery Sets in Pakistan
            </h2>
            <p className="mt-5 max-w-[1450px] text-sm leading-7 text-[#51463E] sm:text-base sm:leading-8">
                Discover bridal jewellery at Starry Jewellery for Mehndi, Barat, Walima
                and other wedding celebrations. Explore statement necklace sets,
                kundan-inspired designs, pearl accents and zircon details, curated for
                both traditional and contemporary looks.
            </p>
            <p className="mt-5 max-w-[1450px] text-sm leading-7 text-[#51463E] sm:text-base sm:leading-8">
                Complete your look with{' '}
                <Link
                  href="/category/bridal-hair-accessories"
                  className="underline underline-offset-2 hover:text-[#9A7138]"
                >
                  bindiya and jhumar
                </Link>
                ,{' '}
                <Link
                  href="/category/bridal-bangles"
                  className="underline underline-offset-2 hover:text-[#9A7138]"
                >
                  bangles
                </Link>
                ,{' '}
                <Link
                  href="/category/bridal-earrings"
                  className="underline underline-offset-2 hover:text-[#9A7138]"
                >
                  earrings
                </Link>{' '}
                and{' '}
                <Link
                  href="/category/bridal-jewelry-sets"
                  className="underline underline-offset-2 hover:text-[#9A7138]"
                >
                  necklace sets
                </Link>
                . Browse the{' '}
                <Link
                  href="/collections/mehndi-collection"
                  className="underline underline-offset-2 hover:text-[#9A7138]"
                >
                  Mehndi
                </Link>
                ,{' '}
                <Link
                  href="/collections/baraat-collection"
                  className="underline underline-offset-2 hover:text-[#9A7138]"
                >
                  Barat
                </Link>{' '}
                and{' '}
                <Link
                  href="/collections/walima-collection"
                  className="underline underline-offset-2 hover:text-[#9A7138]"
                >
                  Walima
                </Link>{' '}
                collections to find pieces for every part of your celebration.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-[1250px] sm:mt-14">
            <h3 className="font-serif text-3xl font-medium tracking-tight text-[#271F1A] sm:text-4xl">
                Buying Guide
            </h3>
            <p className="mt-5 text-sm leading-7 text-[#51463E] sm:text-base sm:leading-8">
                Choose bridal jewellery to complement your neckline, embroidery,
                colour palette, hairstyle and dupatta styling. With a heavily
                embellished outfit, a balanced combination can complete the look;
                simpler outfits can carry a statement set. Pair a choker with a longer
                mala for a layered effect when the shapes and details coordinate.
            </p>
          </div>
        </section>
      </section>
    </div>
  );
}

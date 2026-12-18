'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { Product, ProductType } from '@/types/store';
import type { SaleCampaign } from '@/types/saleCampaign';

type CollectionKind = 'bridal' | 'sale';
type CollectionSort =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'discount-desc';

interface ProductPageResult {
  products: Product[];
  total: number;
  totalPages: number;
  source: 'mongodb' | 'static';
  error?: string;
}

interface PromotionalCollectionPageProps {
  kind: CollectionKind;
  saleCampaign?: SaleCampaign | null;
}

const PRODUCT_TYPES: ProductType[] = [
  '22K Gold',
  '18K Gold',
  'Polki & Kundan',
  'Diamond & Gemstone',
  'Pearl',
  'Fashion Jewelry',
];

const PAGE_SIZE = 24;

export function PromotionalCollectionPage({
  kind,
  saleCampaign = null,
}: PromotionalCollectionPageProps) {
  const isBridal = kind === 'bridal';
  const [products, setProducts] = useState<Product[]>([]);
  const [productType, setProductType] = useState('all');
  const [sort, setSort] = useState<CollectionSort>(isBridal ? 'featured' : 'discount-desc');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams({
      limit: String(PAGE_SIZE),
      page: String(page),
      sort,
    });

    if (productType !== 'all') query.set('productType', productType);
    if (isBridal) {
      query.set('collection', 'bridal-atelier');
      query.set('scope', 'bridal');
      query.set('availability', 'in-stock');
    } else {
      query.set('discount', 'discounted');
    }

    setLoading(true);
    setError(null);
    fetch(`/api/products?${query.toString()}`, {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = (await response.json()) as ProductPageResult;
        if (!response.ok) {
          throw new Error(result.error || 'The collection could not be loaded.');
        }
        if (result.source !== 'mongodb') {
          throw new Error('The live MongoDB product catalog is currently unavailable.');
        }
        return result;
      })
      .then((result) => {
        setProducts(result.products);
        setTotal(result.total);
        setTotalPages(result.totalPages);
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        console.error(`Failed to load the ${kind} collection.`, requestError);
        setProducts([]);
        setTotal(0);
        setTotalPages(1);
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'The collection could not be loaded. Please try again.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [isBridal, kind, page, productType, sort]);

  const updateSort = (value: string) => {
    setSort(value as CollectionSort);
    setPage(1);
  };

  const updateProductType = (value: string) => {
    setProductType(value);
    setPage(1);
  };

  const title = isBridal ? 'The Bridal Collection' : saleCampaign?.title || 'The Sale Collection';
  const description = isBridal
    ? 'Heirloom-inspired sets, luminous necklaces, statement earrings and ceremonial finishing touches, selected for your most treasured celebrations.'
    : saleCampaign
      ? `${saleCampaign.discountText}. Discover genuine offers on selected jewellery, with each reduced price shown alongside its original price and exact saving.`
      : 'Discover genuine offers on selected jewellery. Every reduced price is shown alongside its original price and exact saving.';
  const heroImage = isBridal
    ? '/images/hero_bridal_gold_set_1796227151793.jpg'
    : '/images/gold_bangles_stack_1796227152887.jpg';

  return (
    <div className="min-h-screen bg-[#FFF8F1]">
      <section className="relative isolate min-h-[300px] overflow-hidden bg-[#3B2117] sm:min-h-[360px]">
        <div className="absolute inset-0 -z-20">
          <LuxuryImage
            src={heroImage}
            alt={isBridal ? 'Bridal gold jewellery set' : 'Selected jewellery offers'}
            objectPosition="center 42%"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#29110D]/90 via-[#3B2117]/70 to-[#3B2117]/20" />
        <div className="mx-auto flex min-h-[300px] max-w-[1380px] items-center px-4 py-12 sm:min-h-[360px] sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#F1DFD0]">
              <Link href="/" className="transition-colors hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{isBridal ? 'Bridal Collection' : 'Sale'}</span>
            </nav>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7C982]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {isBridal ? 'For your most cherished day' : saleCampaign?.discountText || 'Selected pieces, special prices'}
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#FFF8F1] sm:text-6xl">
              {title}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#F1DFD0] sm:text-base">
              {description}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 border-b border-[#EAD8C6] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7138]">
              {isBridal ? 'Curated for the celebration' : 'Real reductions, clearly shown'}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#3B2117] sm:text-3xl">
              {loading ? 'Discover the collection' : `${total} ${total === 1 ? 'piece' : 'pieces'}`}
            </h2>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#5A3E31]">
              <SlidersHorizontal className="h-4 w-4 text-[#9A7138]" aria-hidden="true" />
              <span className="sr-only">Filter by jewellery type</span>
              <select
                value={productType}
                onChange={(event) => updateProductType(event.target.value)}
                className="min-h-10 rounded-xl border border-[#E4D5C7] bg-white px-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
              >
                <option value="all">All jewellery types</option>
                {PRODUCT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type === 'Fashion Jewelry' ? 'Fashion Jewellery' : type}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-[#5A3E31]">
              <span className="whitespace-nowrap">Sort by</span>
              <select
                value={sort}
                onChange={(event) => updateSort(event.target.value)}
                className="min-h-10 rounded-xl border border-[#E4D5C7] bg-white px-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
              >
                {isBridal ? (
                  <>
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </>
                ) : (
                  <>
                    <option value="discount-desc">Biggest discount</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </>
                )}
              </select>
            </label>
          </div>
        </div>

        {error ? (
          <div role="alert" className="rounded-2xl border border-[#EAD8C6] bg-white px-5 py-10 text-center">
            <h3 className="font-serif text-xl font-semibold text-[#3B2117]">
              This collection is temporarily unavailable
            </h3>
            <p className="mt-2 text-sm text-[#7A5B4C]">{error}</p>
          </div>
        ) : loading ? (
          <div aria-label="Loading collection" aria-busy="true" className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-square rounded-xl border border-[#EAD8C6] bg-[#F1DFD0]" />
                <div className="mt-3 h-4 w-3/4 rounded bg-[#EAD8C6]" />
                <div className="mt-2 h-4 w-1/2 rounded bg-[#EAD8C6]" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] px-6 py-14 text-center shadow-[0_8px_24px_-14px_rgba(59,33,23,0.14)]">
            <Sparkles className="mx-auto h-8 w-8 text-[#B6914B]" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#3B2117]">
              {isBridal ? 'A collection being lovingly curated' : 'No pieces on sale right now'}
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#7A5B4C]">
              {isBridal
                ? 'Our bridal edit is being prepared. Please visit again soon to explore the latest ceremonial designs.'
                : 'There are no active products with a valid sale price at the moment. Check back soon for future offers.'}
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#5A2E1B] px-6 py-3 text-xs font-semibold text-[#FFF8F1] transition-colors hover:bg-[#3B2117]"
            >
              Explore the Jewellery Collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} showBadge />
              ))}
            </div>
            {totalPages > 1 && (
              <nav aria-label="Collection pages" className="mt-9 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  className="min-h-10 rounded-full border border-[#D8C2AD] px-4 text-xs font-semibold text-[#5A2E1B] transition-colors hover:bg-[#F1DFD0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-xs tabular-nums text-[#7A5B4C]">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                  className="min-h-10 rounded-full border border-[#D8C2AD] px-4 text-xs font-semibold text-[#5A2E1B] transition-colors hover:bg-[#F1DFD0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
}

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { listProducts } from '@/services/productService';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured order' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'best-selling', label: 'Best Selling' },
] as const;

type FeaturedSort = (typeof SORT_OPTIONS)[number]['value'];

function getSingleParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function getPageHref(page: number, sort: FeaturedSort): string {
  const search = new URLSearchParams({ page: String(page), sort });
  return `/featured-products?${search.toString()}`;
}

export const dynamic = 'force-dynamic';

export default async function FeaturedProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[]; sort?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedPage = Number(getSingleParam(params.page) ?? '1');
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const requestedSort = getSingleParam(params.sort);
  const sort: FeaturedSort = SORT_OPTIONS.some((option) => option.value === requestedSort)
    ? (requestedSort as FeaturedSort)
    : 'featured';

  try {
    let result = await listProducts({ isFeatured: true, page, limit: 12, sort });
    if (result.total > 0 && page > result.totalPages) {
      result = await listProducts({
        isFeatured: true,
        page: result.totalPages,
        limit: 12,
        sort,
      });
    }
    const safePage = Math.min(result.page, result.totalPages);

    return (
      <main className="min-h-screen bg-[#FFF8F1] text-[#3B2117]">
        <header className="border-b border-[#EAD8C6] bg-[#FDF3E7] py-8 sm:py-10">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-[#7A5B4C]">
              <Link href="/" className="hover:text-[#3B2117]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#3B2117]">Featured Products</span>
            </nav>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6D5D]">
                  <Sparkles className="h-4 w-4 text-[#B1843B]" />
                  starry Jewels & Accessories
                </p>
                <h1 className="font-serif text-3xl font-semibold sm:text-4xl">
                  Featured Products
                </h1>
                <p className="mt-2 max-w-xl text-sm text-[#7A5B4C]">
                  Discover our handpicked selection of women’s jewelry, chosen for every memorable
                  moment.
                </p>
              </div>
              <p className="text-sm font-medium text-[#7A5B4C]" aria-live="polite">
                {result.total} {result.total === 1 ? 'piece' : 'pieces'}
              </p>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <form action="/featured-products" method="get" className="flex items-center gap-2">
              <input type="hidden" name="page" value="1" />
              <label htmlFor="featured-sort" className="text-sm font-medium text-[#5A3E31]">
                Sort by
              </label>
              <select
                id="featured-sort"
                name="sort"
                defaultValue={sort}
                className="rounded-lg border border-[#E4D5C7] bg-white px-3 py-2 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="rounded-lg bg-[#5A2E1B] px-4 py-2 text-sm font-semibold text-[#FFF8F1] transition hover:bg-[#462214]"
              >
                Apply
              </button>
            </form>
          </div>

          {result.products.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {result.products.map((product) => (
                  <ProductCard key={product.id} product={product} showBadge />
                ))}
              </div>
              {result.totalPages > 1 && (
                <nav
                  aria-label="Featured products pages"
                  className="mt-10 flex items-center justify-center gap-3"
                >
                  {safePage > 1 ? (
                    <Link
                      href={getPageHref(safePage - 1, sort)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm font-medium text-[#5A2E1B] hover:bg-[#FAF4ED]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Previous
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm text-[#9B7F71]">
                      <ArrowLeft className="h-4 w-4" />
                      Previous
                    </span>
                  )}
                  <span className="text-sm tabular-nums text-[#7A5B4C]">
                    Page {safePage} of {result.totalPages}
                  </span>
                  {safePage < result.totalPages ? (
                    <Link
                      href={getPageHref(safePage + 1, sort)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm font-medium text-[#5A2E1B] hover:bg-[#FAF4ED]"
                    >
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm text-[#9B7F71]">
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </nav>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-[#EAD8C6] bg-white px-6 py-16 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-[#B1843B]" />
              <h2 className="mt-4 font-serif text-2xl font-semibold">No featured pieces yet</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#7A5B4C]">
                Our featured collection is being curated. Explore the full women’s jewelry
                collection in the meantime.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex rounded-lg bg-[#5A2E1B] px-5 py-2.5 text-sm font-semibold text-[#FFF8F1] hover:bg-[#462214]"
              >
                Shop Jewelry
              </Link>
            </div>
          )}
        </section>
      </main>
    );
  } catch (error) {
    console.error('Failed to load featured products.', error);
    return (
      <main className="min-h-screen bg-[#FFF8F1] px-4 py-16 text-center text-[#3B2117]">
        <h1 className="font-serif text-3xl font-semibold">Featured Products</h1>
        <p role="alert" className="mx-auto mt-4 max-w-xl text-sm text-[#8B3027]">
          We could not load featured products. Please try again in a moment.
        </p>
        <Link href="/" className="mt-6 inline-flex text-sm font-semibold text-[#5A2E1B] underline">
          Return to Home
        </Link>
      </main>
    );
  }
}

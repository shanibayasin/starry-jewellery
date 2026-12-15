'use client';

import { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';
import { useAdmin } from '@/context/AdminContext';
import { formatAdminPkr } from '@/data/adminMockData';
import { isStorefrontJewelryProduct } from '@/lib/catalogRules';
import { slugify } from '@/lib/validators';

export default function AdminFeaturedProductsPage() {
  const { products, categories, setProductFeatured, notify } = useAdmin();
  const [search, setSearch] = useState('');
  const [pendingIds, setPendingIds] = useState<string[]>([]);
  const activeCategorySlugs = useMemo(
    () =>
      new Set(
        categories
        .filter(
          (category) =>
            category.isActive &&
            (category.audience === 'Women' || category.audience === 'Men')
        )
          .map((category) => category.slug)
      ),
    [categories]
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }, [products, search]);

  const toggleFeatured = async (id: string, isFeatured: boolean) => {
    setPendingIds((current) => [...current, id]);
    try {
      await setProductFeatured(id, isFeatured);
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not update featured status.',
        'warning'
      );
    } finally {
      setPendingIds((current) => current.filter((pendingId) => pendingId !== id));
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Featured Products"
        breadcrumbs={[
          { label: 'Dashboard', href: '/admin' },
          { label: 'Featured Products' },
        ]}
      />

      <section className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] sm:p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#3B2117]">
              {products.filter((product) => product.isFeatured).length} featured of{' '}
              {products.length} products
            </p>
            <p className="mt-1 text-xs text-[#8C6D5E]">
              Featured status is independent of New Arrivals and does not create duplicate products.
            </p>
          </div>
          <label className="relative block w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-10 pr-3 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E4D5C7] px-5 py-12 text-center">
            <Sparkles className="mx-auto h-7 w-7 text-[#B1843B]" />
            <h2 className="mt-3 font-semibold text-[#3B2117]">
              {products.length === 0 ? 'No products available' : 'No products match your search'}
            </h2>
            <p className="mt-1 text-sm text-[#7A5B4C]">
              {products.length === 0
                ? 'Products from the catalog will appear here when available.'
                : 'Try a different product name, SKU, or category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => {
              const isFeatured = product.isFeatured === true;
              const canFeature =
                product.status === 'Published' &&
                isStorefrontJewelryProduct(
                  product.gender,
                  product.categorySlug ?? slugify(product.category),
                  activeCategorySlugs
                );
              const isPending = pendingIds.includes(product.id);
              const stockStatus =
                product.stock === 0
                  ? 'Out of Stock'
                  : product.stock <= 10
                    ? 'Low Stock'
                    : 'In Stock';

              return (
                <article
                  key={product.id}
                  className="flex min-w-0 gap-3 rounded-xl border border-[#EFE5DA] bg-[#FFFDFA] p-3 sm:p-4"
                >
                  <img
                    src={product.images[0] || '/images/hero_bridal_gold_set_1796227151793.jpg'}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 shrink-0 rounded-lg border border-[#EAE0D5] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-sm font-semibold text-[#3B2117]" title={product.name}>
                      {product.name}
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-[#7A5B4C]">{product.category}</p>
                    <p className="mt-1 text-sm font-semibold tabular-nums text-[#5A2E1B]">
                      {formatAdminPkr(product.salePrice ?? product.price)}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <AdminStatusBadge status={stockStatus} />
                      <AdminStatusBadge status={product.status} />
                    </div>
                    <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#5A3E31]">
                      <input
                        type="checkbox"
                        checked={isFeatured}
                        disabled={isPending || (!canFeature && !isFeatured)}
                        onChange={(event) =>
                          void toggleFeatured(product.id, event.currentTarget.checked)
                        }
                        aria-label={`${isFeatured ? 'Remove' : 'Mark'} ${product.name} ${
                          isFeatured ? 'from' : 'as'
                        } featured`}
                        className="h-4 w-4 accent-[#5A2E1B] disabled:cursor-not-allowed"
                      />
                      {isPending ? 'Saving…' : isFeatured ? 'Featured' : 'Mark as Featured'}
                    </label>
                    {!canFeature && !isFeatured && (
                      <p className="mt-1 text-[11px] text-[#8C6D5E]">
                        Only active Women, Men, or Unisex jewellery can be featured.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

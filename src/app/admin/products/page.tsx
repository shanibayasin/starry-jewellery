'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Edit2, Plus, Search, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { isStorefrontJewelryProduct } from '@/lib/catalogRules';
import { slugify } from '@/lib/validators';
import { isActiveNewArrival } from '@/lib/newArrivals';
import { formatAdminPkr } from '@/data/adminMockData';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';

const PAGE_SIZE = 6;

export default function AdminProductsPage() {
  const { products, categories, updateProduct, deleteProduct, notify, openConfirm } = useAdmin();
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
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All Records');
  const [featuredFilter, setFeaturedFilter] = useState('All Products');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === 'All Categories' || p.category === categoryFilter;
      const isJewelry = isStorefrontJewelryProduct(
        p.gender,
        p.categorySlug ?? slugify(p.category),
        activeCategorySlugs
      );
      const matchesStatus =
        statusFilter === 'All Records' ||
        (statusFilter === 'Active Jewelry' && isJewelry && p.status === 'Published') ||
        (statusFilter === 'Inactive Jewelry' && isJewelry && p.status === 'Draft') ||
        (statusFilter === 'Hidden Unrelated' && !isJewelry);
      const matchesFeatured =
        featuredFilter === 'All Products' ||
        (featuredFilter === 'Featured' && p.isFeatured === true) ||
        (featuredFilter === 'Not Featured' && p.isFeatured !== true);
      return matchesSearch && matchesCategory && matchesStatus && matchesFeatured;
    });
  }, [products, activeCategorySlugs, search, categoryFilter, statusFilter, featuredFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Products"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Products' }]}
        actions={
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] shadow-sm hover:bg-[#462214] transition"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Product</span>
          </Link>
        }
      />

      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        {/* Toolbar */}
        <div className="mb-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search products by name, SKU, or category..."
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-10 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by category"
              className="rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs font-medium text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
            >
              <option value="All Categories">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by status"
              className="rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs font-medium text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
            >
              <option value="All Records">All Records</option>
              <option value="Active Jewelry">Active Jewellery</option>
              <option value="Inactive Jewelry">Inactive Jewellery</option>
              <option value="Hidden Unrelated">Hidden Unrelated</option>
            </select>

            <select
              value={featuredFilter}
              onChange={(e) => {
                setFeaturedFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by featured status"
              className="rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs font-medium text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
            >
              <option value="All Products">All Products</option>
              <option value="Featured">Featured</option>
              <option value="Not Featured">Not Featured</option>
            </select>

            {(search ||
              categoryFilter !== 'All Categories' ||
              statusFilter !== 'All Records' ||
              featuredFilter !== 'All Products') && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategoryFilter('All Categories');
                  setStatusFilter('All Records');
                  setFeaturedFilter('All Products');
                  setPage(1);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4D5C7] bg-white px-3 py-2 text-xs font-semibold text-[#5A2E1B] hover:bg-[#FAF4ED] cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Products Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                <th className="py-3 pr-3 font-semibold">Image</th>
                <th className="py-3 pr-3 font-semibold">Product Name</th>
                <th className="py-3 pr-3 font-semibold">SKU</th>
                <th className="py-3 pr-3 font-semibold">Category</th>
                <th className="py-3 pr-3 font-semibold">Price</th>
                <th className="py-3 pr-3 font-semibold">Sale Price</th>
                <th className="py-3 pr-3 font-semibold">Stock</th>
                <th className="py-3 pr-3 font-semibold">Featured</th>
                <th className="py-3 pr-3 font-semibold">New Arrival</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5ECE2]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-10 text-center text-sm text-[#7A5B4C]">
                    No products match the selected filters.
                  </td>
                </tr>
              ) : (
                paginated.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAF6F0]/60 transition">
                    <td className="py-3 pr-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-xl object-cover border border-[#EAE0D5]"
                      />
                    </td>
                    <td className="py-3 pr-3">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="font-semibold text-[#3B2117] hover:text-[#5A2E1B]"
                      >
                        {product.name}
                      </Link>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-[#8C6D5E]">
                        <span>{product.subcategory}</span>
                        {product.isFeatured && (
                          <span className="rounded bg-[#F7E9C9] px-1.5 py-0.5 font-semibold text-[#7A5115]">
                            Featured
                          </span>
                        )}
                        {product.showOnHomepage && (
                          <span className="rounded bg-[#FAF2E7] px-1.5 py-0.5 font-semibold text-[#5A2E1B]">
                            Home
                          </span>
                        )}
                        {product.onSale && (
                          <span className="rounded bg-[#FDE9E7] px-1.5 py-0.5 font-semibold text-[#A83227]">
                            Sale
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 pr-3 font-medium text-[#5A3E31] tabular-nums">
                      {product.sku}
                    </td>
                    <td className="py-3 pr-3 text-[#5A3E31]">{product.category}</td>
                    <td className="py-3 pr-3 font-medium text-[#3B2117] tabular-nums">
                      {formatAdminPkr(product.price)}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-[#5A2E1B] tabular-nums">
                      {product.salePrice ? formatAdminPkr(product.salePrice) : '—'}
                    </td>
                    <td className="py-3 pr-3 tabular-nums">
                      <span
                        className={`font-semibold ${
                          product.stock === 0
                            ? 'text-[#B94A3E]'
                            : product.stock <= 10
                            ? 'text-[#B26A14]'
                            : 'text-[#3B2117]'
                        }`}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 pr-3">
                      <label className="inline-flex items-center gap-2 text-[11px] font-medium text-[#5A3E31]">
                        <input
                          type="checkbox"
                          checked={product.isFeatured === true}
                          disabled={
                            !(product.status === 'Published' &&
                              isStorefrontJewelryProduct(
                                product.gender,
                                product.categorySlug ?? slugify(product.category),
                                activeCategorySlugs
                              )) &&
                            product.isFeatured !== true
                          }
                          onChange={(event) =>
                            void updateProduct(product.id, {
                              isFeatured: event.currentTarget.checked,
                            }).catch((error: unknown) =>
                              notify(
                                error instanceof Error ? error.message : 'Could not update featured status.',
                                'warning'
                              )
                            )
                          }
                          aria-label={`${product.isFeatured ? 'Remove' : 'Mark'} ${product.name} ${
                            product.isFeatured ? 'from' : 'as'
                          } featured`}
                          className="h-4 w-4 accent-[#5A2E1B] disabled:cursor-not-allowed"
                        />
                        {product.isFeatured ? 'Featured' : 'Set featured'}
                      </label>
                    </td>
                    <td className="py-3 pr-3">
                      {product.newArrival ? (
                        <div>
                          <span
                            className={`font-semibold ${
                              isActiveNewArrival({
                                isNewArrival: product.newArrival,
                                newArrivalUntil: product.newArrivalUntil,
                              })
                                ? 'text-[#3F7040]'
                                : 'text-[#B26A14]'
                            }`}
                          >
                            {isActiveNewArrival({
                              isNewArrival: product.newArrival,
                              newArrivalUntil: product.newArrivalUntil,
                            })
                              ? 'Active'
                              : 'Expired'}
                          </span>
                          <div className="mt-0.5 text-[10px] text-[#8C6D5E]">
                            {product.newArrivalUntil
                              ? `Until ${new Date(product.newArrivalUntil).toLocaleDateString()}`
                              : 'No expiry'}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#8C6D5E]">Off</span>
                      )}
                    </td>
                    <td className="py-3 pr-3">
                      {isStorefrontJewelryProduct(
                        product.gender,
                        product.categorySlug ?? slugify(product.category),
                        activeCategorySlugs
                      ) ? (
                        <button
                          type="button"
                          onClick={() =>
                            void updateProduct(product.id, {
                              status: product.status === 'Published' ? 'Draft' : 'Published',
                            }).catch((error: unknown) =>
                              notify(
                                error instanceof Error ? error.message : 'Could not update product.',
                                'warning'
                              )
                            )
                          }
                          title="Click to publish or unpublish"
                          className="cursor-pointer"
                        >
                          <AdminStatusBadge status={product.status} />
                        </button>
                      ) : (
                        <AdminStatusBadge status="Hidden unrelated" />
                      )}
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          aria-label={`Edit ${product.name}`}
                          className="rounded-lg border border-[#E4D5C7] p-1.5 text-[#5A3E31] hover:border-[#5A2E1B] hover:bg-[#FAF4ED] transition"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            openConfirm({
                              title: 'Delete Product',
                              message: `Are you sure you want to delete "${product.name}" (${product.sku})? This action cannot be undone.`,
                              confirmLabel: 'Delete Product',
                              onConfirm: () => deleteProduct(product.id),
                            })
                          }
                          aria-label={`Delete ${product.name}`}
                          className="rounded-lg border border-[#E4D5C7] p-1.5 text-[#B94A3E] hover:border-[#B94A3E] hover:bg-[#FDE9E7] transition cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#F2E8DE] pt-4 text-xs text-[#7A5B4C]">
          <p className="tabular-nums">
            Showing{' '}
            {filtered.length === 0
              ? 0
              : (safePage - 1) * PAGE_SIZE + 1}{' '}
            – {Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length} products
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-[#E4D5C7] px-2.5 py-1 text-xs font-medium disabled:opacity-40 hover:bg-[#FAF4ED] cursor-pointer"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`h-7 w-7 rounded-lg text-xs font-semibold tabular-nums transition cursor-pointer ${
                  num === safePage
                    ? 'bg-[#5A2E1B] text-[#FFF8F1]'
                    : 'border border-[#E4D5C7] text-[#3B2117] hover:bg-[#FAF4ED]'
                }`}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-[#E4D5C7] px-2.5 py-1 text-xs font-medium disabled:opacity-40 hover:bg-[#FAF4ED] cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, Minus, PackageX, Plus, Search } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';

type StockTab = 'all' | 'low' | 'out';

export default function AdminInventoryPage() {
  const { products, updateProductStock } = useAdmin();
  const [tab, setTab] = useState<StockTab>('all');
  const [search, setSearch] = useState('');
  const [draftQty, setDraftQty] = useState<Record<string, string>>({});

  const lowCount = useMemo(
    () => products.filter((p) => p.stock > 0 && p.stock <= 10).length,
    [products]
  );
  const outCount = useMemo(
    () => products.filter((p) => p.stock === 0).length,
    [products]
  );
  const totalUnits = useMemo(
    () => products.reduce((acc, p) => acc + p.stock, 0),
    [products]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesTab =
        tab === 'all' ||
        (tab === 'low' && p.stock > 0 && p.stock <= 10) ||
        (tab === 'out' && p.stock === 0);
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [products, tab, search]);

  const getStockLabel = (stock: number) => {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 10) return 'Low Stock';
    return 'In Stock';
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Inventory"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Inventory' }]}
      />

      {/* Inventory Health Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
          <p className="text-xs font-medium text-[#7A5B4C]">Total Available Units</p>
          <p className="mt-1.5 text-2xl font-bold text-[#3B2117] tabular-nums">
            {totalUnits.toLocaleString('en-PK')}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#7A5B4C]">Low Stock Warnings (≤ 10)</p>
            <p className="mt-1.5 text-2xl font-bold text-[#9E620A] tabular-nums">
              {lowCount}
            </p>
          </div>
          <span className="rounded-xl bg-[#FEF3D6] p-2.5 text-[#9E620A]">
            <AlertTriangle className="h-5 w-5" />
          </span>
        </div>
        <div className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#7A5B4C]">Out of Stock Products</p>
            <p className="mt-1.5 text-2xl font-bold text-[#A83227] tabular-nums">
              {outCount}
            </p>
          </div>
          <span className="rounded-xl bg-[#FDE9E7] p-2.5 text-[#A83227]">
            <PackageX className="h-5 w-5" />
          </span>
        </div>
      </div>

      {/* Main Inventory Table */}
      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        <div className="mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All Stock (${products.length})` },
              { id: 'low', label: `Low Stock (${lowCount})` },
              { id: 'out', label: `Out of Stock (${outCount})` },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as StockTab)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#5A2E1B] text-[#FFF8F1]'
                    : 'border border-[#E4D5C7] bg-[#FAF7F3] text-[#5A3E31] hover:bg-[#F1DFD0]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search SKU or product..."
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-10 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                <th className="py-3 pr-3 font-semibold">Product</th>
                <th className="py-3 pr-3 font-semibold">SKU</th>
                <th className="py-3 pr-3 font-semibold">Category</th>
                <th className="py-3 pr-3 font-semibold">Available</th>
                <th className="py-3 pr-3 font-semibold">Stock Status</th>
                <th className="py-3 font-semibold text-right">Update Quantity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5ECE2]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-[#7A5B4C]">
                    No products in this inventory view.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => {
                  const inputValue = draftQty[p.id] ?? String(p.stock);
                  return (
                    <tr key={p.id} className="hover:bg-[#FAF6F0]/60 transition">
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className="h-10 w-10 rounded-xl object-cover border border-[#EAE0D5]"
                          />
                          <span className="font-semibold text-[#3B2117]">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-3 font-medium text-[#5A3E31] tabular-nums">
                        {p.sku}
                      </td>
                      <td className="py-3 pr-3 text-[#7A5B4C]">{p.category}</td>
                      <td className="py-3 pr-3 font-bold text-[#3B2117] tabular-nums">
                        {p.stock} units
                      </td>
                      <td className="py-3 pr-3">
                        <AdminStatusBadge status={getStockLabel(p.stock)} />
                      </td>
                      <td className="py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              const next = Math.max(0, p.stock - 1);
                              setDraftQty((prev) => ({ ...prev, [p.id]: String(next) }));
                              updateProductStock(p.id, next);
                            }}
                            aria-label={`Decrease stock for ${p.name}`}
                            className="rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] p-1.5 text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <input
                            type="number"
                            min={0}
                            value={inputValue}
                            onChange={(e) =>
                              setDraftQty((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                            aria-label={`Stock quantity for ${p.name}`}
                            className="w-16 rounded-lg border border-[#E4D5C7] bg-white px-2 py-1 text-center text-xs font-semibold text-[#3B2117] tabular-nums focus:border-[#5A2E1B] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = p.stock + 1;
                              setDraftQty((prev) => ({ ...prev, [p.id]: String(next) }));
                              updateProductStock(p.id, next);
                            }}
                            aria-label={`Increase stock for ${p.name}`}
                            className="rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] p-1.5 text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const parsed = Number(inputValue);
                              if (!Number.isNaN(parsed) && parsed >= 0) {
                                updateProductStock(p.id, parsed);
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#5A2E1B] px-2.5 py-1.5 text-[11px] font-semibold text-[#FFF8F1] hover:bg-[#462214] cursor-pointer"
                          >
                            <Check className="h-3 w-3" />
                            <span>Save</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

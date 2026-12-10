'use client';

import React, { useMemo, useState } from 'react';
import { Eye, Search, SlidersHorizontal } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { formatAdminPkr } from '@/data/adminMockData';
import type { AdminOrder, AdminOrderStatus } from '@/types/admin';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';
import { OrderInvoiceModal } from '@/components/admin/OrderInvoiceModal';

const ORDER_STATUSES: AdminOrderStatus[] = [
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const PAGE_SIZE = 5;

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q) ||
        o.paymentMethod.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All Status' || o.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  const liveOrder = useMemo(
    () => (selectedOrder ? orders.find((o) => o.id === selectedOrder.id) ?? selectedOrder : null),
    [orders, selectedOrder]
  );

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Orders"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Orders' }]}
      />

      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        {/* Filter Bar */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search orders by ID, customer, city, or payment method..."
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-10 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter orders by status"
              className="rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs font-medium text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
            >
              <option value="All Status">All Status</option>
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            {(search || statusFilter !== 'All Status') && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('All Status');
                  setPage(1);
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#5A2E1B] hover:bg-[#FAF4ED] cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                <th className="py-3 pr-3 font-semibold">Order ID</th>
                <th className="py-3 pr-3 font-semibold">Customer</th>
                <th className="py-3 pr-3 font-semibold">Date</th>
                <th className="py-3 pr-3 font-semibold">Total</th>
                <th className="py-3 pr-3 font-semibold">Payment</th>
                <th className="py-3 pr-3 font-semibold">Pay Status</th>
                <th className="py-3 pr-3 font-semibold">Order Status</th>
                <th className="py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5ECE2]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-sm text-[#7A5B4C]">
                    No orders match your filter criteria.
                  </td>
                </tr>
              ) : (
                paginated.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FAF6F0]/60 transition">
                    <td className="py-3 pr-3 font-bold text-[#3B2117] tabular-nums">
                      {order.id}
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-[#3B2117]">{order.customerName}</p>
                      <p className="text-[11px] text-[#8C6D5E]">{order.city}</p>
                    </td>
                    <td className="py-3 pr-3 text-[#7A5B4C] tabular-nums">{order.date}</td>
                    <td className="py-3 pr-3 font-semibold text-[#3B2117] tabular-nums">
                      {formatAdminPkr(order.total)}
                    </td>
                    <td className="py-3 pr-3 font-medium text-[#5A3E31]">
                      {order.paymentMethod}
                    </td>
                    <td className="py-3 pr-3">
                      <AdminStatusBadge status={order.paymentStatus} />
                    </td>
                    <td className="py-3 pr-3">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as AdminOrderStatus)
                        }
                        aria-label={`Change status for ${order.id}`}
                        className="rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-2 py-1 text-[11px] font-semibold text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#5A2E1B] px-3 py-1.5 text-[11px] font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        <span>View</span>
                      </button>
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
            Showing {filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1} –{' '}
            {Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length} orders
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

      <OrderInvoiceModal
        order={liveOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={updateOrderStatus}
      />
    </div>
  );
}

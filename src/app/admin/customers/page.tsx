'use client';

import React, { useMemo, useState } from 'react';
import { Eye, Mail, MapPin, Phone, Search, X } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { formatAdminPkr } from '@/data/adminMockData';
import type { AdminCustomer, AdminOrder } from '@/types/admin';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';
import { OrderInvoiceModal } from '@/components/admin/OrderInvoiceModal';

export default function AdminCustomersPage() {
  const { customers, orders, updateOrderStatus } = useAdmin();
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<AdminCustomer | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }, [customers, search]);

  const customerOrders = useMemo(() => {
    if (!selectedCustomer) return [];
    return orders.filter(
      (o) =>
        o.customerId === selectedCustomer.id ||
        (selectedCustomer.ordersLinkedByEmail !== false &&
          o.customerEmail.toLowerCase() === selectedCustomer.email.toLowerCase())
    );
  }, [orders, selectedCustomer]);

  const liveOrder = useMemo(
    () => (selectedOrder ? orders.find((o) => o.id === selectedOrder.id) ?? selectedOrder : null),
    [orders, selectedOrder]
  );

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Customers"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Customers' }]}
      />

      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers by name, email, phone, or city..."
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-10 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
            />
          </div>
          <p className="text-xs text-[#7A5B4C] tabular-nums">
            {filtered.length} registered customers
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                <th className="py-3 pr-3 font-semibold">Customer</th>
                <th className="py-3 pr-3 font-semibold">Email & Phone</th>
                <th className="py-3 pr-3 font-semibold">City</th>
                <th className="py-3 pr-3 font-semibold">Total Orders</th>
                <th className="py-3 pr-3 font-semibold">Total Spending</th>
                <th className="py-3 pr-3 font-semibold">Tier</th>
                <th className="py-3 font-semibold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5ECE2]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-[#7A5B4C]">
                    No customers match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((customer) => (
                  <tr key={customer.id} className="hover:bg-[#FAF6F0]/60 transition">
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-[#3B2117]">{customer.name}</p>
                      <p className="text-[11px] text-[#8C6D5E] tabular-nums">
                        Joined {customer.joinedDate}
                      </p>
                    </td>
                    <td className="py-3 pr-3">
                      <p className="text-[#3B2117]">{customer.email}</p>
                      <p className="text-[11px] text-[#7A5B4C] tabular-nums">
                        {customer.phone}
                      </p>
                    </td>
                    <td className="py-3 pr-3 text-[#5A3E31]">{customer.city}</td>
                    <td className="py-3 pr-3 font-semibold text-[#3B2117] tabular-nums">
                      {customer.totalOrders}
                    </td>
                    <td className="py-3 pr-3 font-bold text-[#5A2E1B] tabular-nums">
                      {formatAdminPkr(customer.totalSpending)}
                    </td>
                    <td className="py-3 pr-3">
                      <AdminStatusBadge status={customer.status} />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedCustomer(customer)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#3B2117] hover:border-[#5A2E1B] hover:bg-[#FAF4ED] transition cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        <span>View Profile</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between border-b border-[#F2E8DE] pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-bold text-[#3B2117]">
                    {selectedCustomer.name}
                  </h2>
                  <AdminStatusBadge status={selectedCustomer.status} />
                </div>
                <p className="mt-1 text-xs text-[#7A5B4C] tabular-nums">
                  Customer since {selectedCustomer.joinedDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close customer profile"
                className="rounded-lg p-1.5 text-[#7A5B4C] hover:bg-[#FAF4ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#EAE0D5] bg-[#FAF7F3] p-3.5">
                <p className="text-[11px] font-semibold text-[#8C6D5E]">Total Orders</p>
                <p className="mt-1 text-xl font-bold text-[#3B2117] tabular-nums">
                  {selectedCustomer.totalOrders}
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE0D5] bg-[#FAF7F3] p-3.5">
                <p className="text-[11px] font-semibold text-[#8C6D5E]">Total Spending</p>
                <p className="mt-1 text-xl font-bold text-[#5A2E1B] tabular-nums">
                  {formatAdminPkr(selectedCustomer.totalSpending)}
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE0D5] bg-[#FAF7F3] p-3.5">
                <p className="text-[11px] font-semibold text-[#8C6D5E]">City</p>
                <p className="mt-1 text-xl font-bold text-[#3B2117]">
                  {selectedCustomer.city}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#EAE0D5] p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#3B2117]">
                <Mail className="h-3.5 w-3.5 text-[#8C6D5E]" />
                <span>{selectedCustomer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-[#3B2117] tabular-nums">
                <Phone className="h-3.5 w-3.5 text-[#8C6D5E]" />
                <span>{selectedCustomer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-[#5A3E31]">
                <MapPin className="h-3.5 w-3.5 text-[#8C6D5E]" />
                <span>
                  {selectedCustomer.address}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#3B2117] mb-2.5">Order History</h3>
              {customerOrders.length === 0 ? (
                <p className="rounded-xl border border-[#F2E8DE] bg-[#FAF7F3] p-4 text-xs text-[#7A5B4C]">
                  No recent orders recorded in this session for {selectedCustomer.name}.
                </p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-[#EAE0D5]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF4ED] text-[#7A5B4C]">
                      <tr>
                        <th className="px-3 py-2 font-semibold">Order ID</th>
                        <th className="px-3 py-2 font-semibold">Date</th>
                        <th className="px-3 py-2 font-semibold">Total</th>
                        <th className="px-3 py-2 font-semibold">Status</th>
                        <th className="px-3 py-2 font-semibold text-right">Invoice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2E8DE]">
                      {customerOrders.map((ord) => (
                        <tr key={ord.id}>
                          <td className="px-3 py-2.5 font-semibold text-[#3B2117] tabular-nums">
                            {ord.id}
                          </td>
                          <td className="px-3 py-2.5 text-[#7A5B4C] tabular-nums">
                            {ord.date}
                          </td>
                          <td className="px-3 py-2.5 font-semibold tabular-nums">
                            {formatAdminPkr(ord.total)}
                          </td>
                          <td className="px-3 py-2.5">
                            <AdminStatusBadge status={ord.status} />
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedOrder(ord)}
                              className="rounded-lg border border-[#E4D5C7] px-2.5 py-1 text-[11px] font-semibold text-[#5A2E1B] hover:bg-[#FAF4ED]"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <OrderInvoiceModal
        order={liveOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={updateOrderStatus}
      />
    </div>
  );
}

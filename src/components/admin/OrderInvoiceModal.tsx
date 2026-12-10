'use client';

import React, { useState } from 'react';
import { Printer, X } from 'lucide-react';
import { formatAdminPkr } from '@/data/adminMockData';
import type { AdminOrder, AdminOrderStatus } from '@/types/admin';
import { AdminBrandLogo } from './AdminBrandLogo';
import { AdminStatusBadge } from './AdminUi';

interface OrderInvoiceModalProps {
  order: AdminOrder | null;
  onClose: () => void;
  onUpdateStatus?: (id: string, status: AdminOrderStatus) => void;
}

const ORDER_STATUSES: AdminOrderStatus[] = [
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export function OrderInvoiceModal({
  order,
  onClose,
  onUpdateStatus,
}: OrderInvoiceModalProps) {
  const [printPreview, setPrintPreview] = useState(false);

  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-white shadow-2xl">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#EAE0D5] bg-[#FFFDF9] px-6 py-4 print:hidden">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold text-[#3B2117] tabular-nums">
              Order {order.id}
            </h2>
            <AdminStatusBadge status={order.status} />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPrintPreview((prev) => !prev);
                if (typeof window !== 'undefined' && typeof window.print === 'function') {
                  window.print();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8B878] bg-[#FAF4ED] px-3 py-1.5 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] transition cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{printPreview ? 'Close Preview' : 'Print Invoice'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order details"
              className="rounded-lg p-1.5 text-[#7A5B4C] hover:bg-[#F5EBE0] hover:text-[#3B2117]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Invoice & Order Body */}
        <div className="p-6 space-y-6">
          {/* Brand Invoice Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1E6DA] pb-5">
            <div>
              <AdminBrandLogo variant="dark" size="sm" />
              <p className="mt-1.5 text-[11px] text-[#7A5B4C]">
                42-B MM Alam Road, Gulberg III, Lahore • +92 300 1234567
              </p>
            </div>
            <div className="sm:text-right text-xs space-y-1">
              <p className="font-bold text-[#3B2117] uppercase tracking-wider text-[11px]">
                Tax Invoice / Receipt
              </p>
              <p className="text-[#5A3E31] tabular-nums">Invoice: INV-{order.id.replace('#ORD-', '')}</p>
              <p className="text-[#7A5B4C] tabular-nums">Date: {order.date}</p>
            </div>
          </div>

          {/* Customer & Status Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#EAE0D5] bg-[#FAF7F3] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6D5E]">
                Customer & Delivery
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#3B2117]">{order.customerName}</p>
              <p className="text-xs text-[#5A3E31] mt-0.5">{order.customerEmail}</p>
              <p className="text-xs text-[#5A3E31] tabular-nums">{order.customerPhone}</p>
              <p className="mt-2 text-xs text-[#7A5B4C]">
                {order.shippingAddress}, {order.city}
              </p>
            </div>

            <div className="rounded-xl border border-[#EAE0D5] bg-[#FAF7F3] p-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6D5E]">
                Payment & Fulfillment
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#7A5B4C]">Payment Method:</span>
                <span className="font-semibold text-[#3B2117]">{order.paymentMethod}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#7A5B4C]">Payment Status:</span>
                <AdminStatusBadge status={order.paymentStatus} />
              </div>
              {onUpdateStatus && (
                <div className="pt-1 space-y-2 print:hidden">
                  <div>
                    <label className="block text-[11px] font-medium text-[#7A5B4C] mb-1">
                      Update Order Status
                    </label>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onUpdateStatus(order.id, e.target.value as AdminOrderStatus)
                      }
                      className="w-full rounded-lg border border-[#DECBB8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  {order.status !== 'Cancelled' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(order.id, 'Cancelled')}
                      className="w-full rounded-lg border border-[#B94A3E]/35 bg-[#FDE9E7] px-3 py-1.5 text-[11px] font-semibold text-[#A83227] hover:bg-[#FBD7D3] transition cursor-pointer"
                    >
                      {order.paymentMethod === 'COD'
                        ? 'Cancel Order'
                        : 'Cancel Order & Issue Refund'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Line Items */}
          <div className="overflow-x-auto rounded-xl border border-[#EAE0D5]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF4ED] text-[#7A5B4C] uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Item</th>
                  <th className="px-4 py-2.5 font-semibold">SKU</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Qty</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Unit Price</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Line Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2E8DE]">
                {order.items.map((item, idx) => (
                  <tr key={`${item.productId}-${idx}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-9 w-9 rounded-lg object-cover border border-[#EAE0D5]"
                        />
                        <div>
                          <p className="font-semibold text-[#3B2117]">{item.name}</p>
                          <p className="text-[11px] text-[#8C6D5E]">{item.variant}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#7A5B4C] tabular-nums">{item.sku}</td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums">
                      {item.quantity}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatAdminPkr(item.unitPrice)}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-[#3B2117] tabular-nums">
                      {formatAdminPkr(item.unitPrice * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Note */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 pt-1">
            <div className="text-xs text-[#7A5B4C]">
              {order.notes ? (
                <p>
                  <span className="font-semibold text-[#3B2117]">Customer Note:</span>{' '}
                  {order.notes}
                </p>
              ) : (
                <p>Insured standard courier dispatch across Pakistan.</p>
              )}
            </div>
            <div className="w-full sm:w-64 space-y-1.5 text-xs">
              <div className="flex justify-between text-[#7A5B4C]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatAdminPkr(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#7A5B4C]">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {order.shippingFee === 0 ? 'Free' : formatAdminPkr(order.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EAE0D5] pt-2 text-sm font-bold text-[#3B2117]">
                <span>Total</span>
                <span className="tabular-nums">{formatAdminPkr(order.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

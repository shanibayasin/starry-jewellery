'use client';

import React, { useState } from 'react';
import { Edit2, Plus, Tag, Trash2, X } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { formatAdminPkr } from '@/data/adminMockData';
import type { AdminCoupon } from '@/types/admin';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';

export default function AdminDiscountsPage() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon, openConfirm } = useAdmin();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCoupon | null>(null);

  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'Percentage' | 'Fixed'>('Percentage');
  const [discountValue, setDiscountValue] = useState('15');
  const [minOrderAmount, setMinOrderAmount] = useState('3000');
  const [expiryDate, setExpiryDate] = useState('2026-06-30');
  const [usageLimit, setUsageLimit] = useState('250');
  const [isActive, setIsActive] = useState(true);

  const openCreate = () => {
    setEditing(null);
    setCode('');
    setDiscountType('Percentage');
    setDiscountValue('15');
    setMinOrderAmount('3000');
    setExpiryDate('2026-06-30');
    setUsageLimit('250');
    setIsActive(true);
    setModalOpen(true);
  };

  const openEdit = (cpn: AdminCoupon) => {
    setEditing(cpn);
    setCode(cpn.code);
    setDiscountType(cpn.discountType);
    setDiscountValue(String(cpn.discountValue));
    setMinOrderAmount(String(cpn.minOrderAmount));
    setExpiryDate(cpn.expiryDate);
    setUsageLimit(String(cpn.usageLimit));
    setIsActive(cpn.isActive);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const payload = {
      code: code.trim().toUpperCase(),
      discountType,
      discountValue: Math.max(1, Number(discountValue) || 10),
      minOrderAmount: Math.max(0, Number(minOrderAmount) || 0),
      expiryDate,
      usageLimit: Math.max(1, Number(usageLimit) || 100),
      isActive,
    };
    if (editing) {
      updateCoupon(editing.id, payload);
    } else {
      addCoupon(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Discounts & Coupons"
        breadcrumbs={[
          { label: 'Dashboard', href: '/admin' },
          { label: 'Discounts & Coupons' },
        ]}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create Coupon</span>
          </button>
        }
      />

      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                <th className="py-3 pr-3 font-semibold">Coupon Code</th>
                <th className="py-3 pr-3 font-semibold">Discount</th>
                <th className="py-3 pr-3 font-semibold">Min Order</th>
                <th className="py-3 pr-3 font-semibold">Expiry Date</th>
                <th className="py-3 pr-3 font-semibold">Usage</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5ECE2]">
              {coupons.map((cpn) => (
                <tr key={cpn.id} className="hover:bg-[#FAF6F0]/60 transition">
                  <td className="py-3 pr-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B878]/60 bg-[#FAF4ED] px-2.5 py-1 font-bold tracking-wide text-[#5A2E1B]">
                      <Tag className="h-3 w-3" />
                      {cpn.code}
                    </span>
                  </td>
                  <td className="py-3 pr-3 font-semibold text-[#3B2117] tabular-nums">
                    {cpn.discountType === 'Percentage'
                      ? `${cpn.discountValue}% OFF`
                      : `${formatAdminPkr(cpn.discountValue)} OFF`}
                  </td>
                  <td className="py-3 pr-3 text-[#5A3E31] tabular-nums">
                    {formatAdminPkr(cpn.minOrderAmount)}
                  </td>
                  <td className="py-3 pr-3 text-[#7A5B4C] tabular-nums">
                    {cpn.expiryDate}
                  </td>
                  <td className="py-3 pr-3 text-[#3B2117] tabular-nums">
                    {cpn.usedCount} / {cpn.usageLimit}
                  </td>
                  <td className="py-3 pr-3">
                    <button
                      type="button"
                      onClick={() => updateCoupon(cpn.id, { isActive: !cpn.isActive })}
                      className="cursor-pointer"
                      title="Toggle active status"
                    >
                      <AdminStatusBadge status={cpn.isActive ? 'Active' : 'Inactive'} />
                    </button>
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(cpn)}
                        aria-label={`Edit ${cpn.code}`}
                        className="rounded-lg border border-[#E4D5C7] p-1.5 text-[#5A3E31] hover:border-[#5A2E1B] hover:bg-[#FAF4ED] cursor-pointer"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openConfirm({
                            title: 'Delete Coupon',
                            message: `Remove promo code "${cpn.code}"? Customers will no longer be able to apply it.`,
                            confirmLabel: 'Delete Coupon',
                            onConfirm: () => deleteCoupon(cpn.id),
                          })
                        }
                        aria-label={`Delete ${cpn.code}`}
                        className="rounded-lg border border-[#E4D5C7] p-1.5 text-[#B94A3E] hover:border-[#B94A3E] hover:bg-[#FDE9E7] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Coupon Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F2E8DE] pb-3">
              <h2 className="text-base font-bold text-[#3B2117]">
                {editing ? `Edit Coupon ${editing.code}` : 'Create Coupon'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#7A5B4C] hover:bg-[#FAF4ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Coupon Code *
                </label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="starry20"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs font-semibold uppercase text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Discount Type
                  </label>
                  <select
                    value={discountType}
                    onChange={(e) =>
                      setDiscountType(e.target.value as 'Percentage' | 'Fixed')
                    }
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  >
                    <option value="Percentage">Percentage (%)</option>
                    <option value="Fixed">Fixed Amount (PKR)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Discount Value *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Min Order Amount (PKR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={minOrderAmount}
                    onChange={(e) => setMinOrderAmount(e.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Usage Limit
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={usageLimit}
                    onChange={(e) => setUsageLimit(e.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Expiry Date
                </label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                />
              </div>

              <label className="flex items-center justify-between rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                <span className="text-xs font-semibold text-[#3B2117]">
                  Coupon Active Status
                </span>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-[#5A2E1B]"
                />
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#E4D5C7] px-4 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#5A2E1B] px-5 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214]"
                >
                  {editing ? 'Update Coupon' : 'Create Coupon'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

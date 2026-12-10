'use client';

import React, { useMemo, useState } from 'react';
import { Check, Star, Trash2, X } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import type { AdminReviewStatus } from '@/types/admin';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';

type ReviewTab = 'All' | AdminReviewStatus;

export default function AdminReviewsPage() {
  const { reviews, updateReviewStatus, deleteReview, openConfirm } = useAdmin();
  const [tab, setTab] = useState<ReviewTab>('All');

  const counts = useMemo(
    () => ({
      All: reviews.length,
      Pending: reviews.filter((r) => r.status === 'Pending').length,
      Approved: reviews.filter((r) => r.status === 'Approved').length,
      Rejected: reviews.filter((r) => r.status === 'Rejected').length,
    }),
    [reviews]
  );

  const filtered = useMemo(() => {
    if (tab === 'All') return reviews;
    return reviews.filter((r) => r.status === tab);
  }, [reviews, tab]);

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Reviews"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Reviews' }]}
      />

      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {(['All', 'Pending', 'Approved', 'Rejected'] as ReviewTab[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setTab(status)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer tabular-nums ${
                tab === status
                  ? 'bg-[#5A2E1B] text-[#FFF8F1]'
                  : 'border border-[#E4D5C7] bg-[#FAF7F3] text-[#5A3E31] hover:bg-[#F1DFD0]'
              }`}
            >
              {status} ({counts[status]})
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#7A5B4C]">
            No customer reviews in this category.
          </div>
        ) : (
          <div className="space-y-3.5">
            {filtered.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#EFE5DA] bg-[#FAF7F3]/75 p-4"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={rev.productImage}
                    alt={rev.productName}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 shrink-0 rounded-xl object-cover border border-[#EAE0D5]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-bold text-[#3B2117]">{rev.productName}</h2>
                      <AdminStatusBadge status={rev.status} />
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-[#D89B3C]">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < rev.rating ? 'fill-[#D89B3C]' : 'text-[#DFCBB7]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-[#5A3E31]">
                        {rev.customerName}
                      </span>
                      <span className="text-[11px] text-[#8C6D5E]">
                        ({rev.city}) • {rev.date}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#3B2117] max-w-2xl">
                      “{rev.comment}”
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {rev.status !== 'Approved' && (
                    <button
                      type="button"
                      onClick={() => updateReviewStatus(rev.id, 'Approved')}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#226A3E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1A5430] transition cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Approve</span>
                    </button>
                  )}
                  {rev.status !== 'Rejected' && (
                    <button
                      type="button"
                      onClick={() => updateReviewStatus(rev.id, 'Rejected')}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs font-semibold text-[#5A3E31] hover:bg-[#F5EBE0] transition cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Reject</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      openConfirm({
                        title: 'Delete Review',
                        message: `Permanently remove ${rev.customerName}'s review for ${rev.productName}?`,
                        confirmLabel: 'Delete Review',
                        onConfirm: () => deleteReview(rev.id),
                      })
                    }
                    aria-label="Delete review"
                    className="rounded-xl border border-[#E4D5C7] bg-white p-2 text-[#B94A3E] hover:border-[#B94A3E] hover:bg-[#FDE9E7] transition cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

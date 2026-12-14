'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { AdminStatusBadge } from '@/components/admin/AdminUi';
import type { ShaadiSeasonCard } from '@/types/shaadiSeason';

interface ShaadiSeasonCardListProps {
  cards: ShaadiSeasonCard[];
  pendingId: string | null;
  onEdit: (card: ShaadiSeasonCard) => void;
  onDelete: (card: ShaadiSeasonCard) => void;
  onToggle: (card: ShaadiSeasonCard, isActive: boolean) => void;
}

export function ShaadiSeasonCardList({
  cards,
  pendingId,
  onEdit,
  onDelete,
  onToggle,
}: ShaadiSeasonCardListProps) {
  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#E4D5C7] bg-white px-5 py-12 text-center">
        <h2 className="font-semibold text-[#3B2117]">No wedding functions yet</h2>
        <p className="mt-1 text-sm text-[#7A5B4C]">
          Add your first function card to populate the homepage carousel.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {cards.map((card) => {
        const pending = pendingId === card.id;
        return (
          <article
            key={card.id}
            className="flex flex-col gap-4 rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] sm:flex-row sm:items-center"
          >
            {card.cardType === 'cta' ? (
              <div className="flex h-24 w-20 shrink-0 flex-col items-center justify-center rounded-lg border border-[#D8C089] bg-[#F7F1E5] px-2 text-center">
                <span className="font-serif text-xs leading-tight text-[#1F1B18]">{card.title}</span>
                <span className="mt-2 rounded-full bg-[#0B3B2B] px-2 py-1 text-[7px] font-bold tracking-wider text-[#F5ECD9]">
                  {card.buttonLabel}
                </span>
              </div>
            ) : (
              <img
                src={card.image}
                alt={card.title}
                className="h-24 w-20 shrink-0 rounded-lg border border-[#EAE0D5] object-cover"
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-[#3B2117]">{card.title}</h2>
                <AdminStatusBadge status={card.isActive ? 'Active' : 'Inactive'} />
                {card.cardType === 'cta' && (
                  <span className="rounded-md bg-[#E8EFE8] px-2.5 py-1 text-[11px] font-semibold text-[#0B3B2B]">
                    Call to action
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-[#7A5B4C]">{card.subtitle || 'No subtitle'}</p>
              <p className="mt-1 truncate text-xs text-[#8C6D5E]">{card.href}</p>
              <p className="mt-1 text-xs text-[#8C6D5E]">Display order: {card.sortOrder}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#5A3E31]">
                <input
                  type="checkbox"
                  checked={card.isActive}
                  disabled={pending}
                  onChange={(event) => onToggle(card, event.currentTarget.checked)}
                  aria-label={`${card.isActive ? 'Disable' : 'Enable'} ${card.title}`}
                  className="h-4 w-4 accent-[#5A2E1B] disabled:opacity-50"
                />
                {pending ? 'Saving…' : 'Active'}
              </label>
              <button
                type="button"
                onClick={() => onEdit(card)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#5A3E31] transition hover:bg-[#FAF7F3]"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => onDelete(card)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#F0D8D4] px-3 py-2 text-xs font-semibold text-[#A83227] transition hover:bg-[#FDE9E7] disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

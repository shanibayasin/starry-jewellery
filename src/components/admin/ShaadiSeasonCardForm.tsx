'use client';

import { useState } from 'react';
import type { ShaadiSeasonCard, ShaadiSeasonCardInput } from '@/types/shaadiSeason';

const CTA_IMAGE_FALLBACK = '/images/hero_bridal_gold_set_1796227151793.jpg';

interface ShaadiSeasonCardFormProps {
  card: ShaadiSeasonCard | null;
  defaultSortOrder: number;
  busy: boolean;
  onCancel: () => void;
  onSave: (input: ShaadiSeasonCardInput) => Promise<void>;
}

export function ShaadiSeasonCardForm({
  card,
  defaultSortOrder,
  busy,
  onCancel,
  onSave,
}: ShaadiSeasonCardFormProps) {
  const [title, setTitle] = useState(card?.title ?? '');
  const [subtitle, setSubtitle] = useState(card?.subtitle ?? '');
  const [image, setImage] = useState(card?.image ?? '');
  const [href, setHref] = useState(card?.href ?? '');
  const [cardType, setCardType] = useState<'image' | 'cta'>(card?.cardType ?? 'image');
  const [buttonLabel, setButtonLabel] = useState(card?.buttonLabel ?? 'BRIDAL SETS');
  const [sortOrder, setSortOrder] = useState(String(card?.sortOrder ?? defaultSortOrder));
  const [isActive, setIsActive] = useState(card?.isActive ?? true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
    if (!allowedTypes.includes(file.type)) {
      setError('Use a JPEG, PNG, WebP, or AVIF image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be 5 MB or smaller.');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const body = new FormData();
      body.append('file', file);
      const response = await fetch('/api/upload', {
        method: 'POST',
        credentials: 'same-origin',
        body,
      });
      const result = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !result.url) {
        throw new Error(result.error || 'Could not upload this image.');
      }
      setImage(result.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Could not upload this image.');
    } finally {
      setUploading(false);
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const parsedOrder = Number(sortOrder);
    if (!Number.isInteger(parsedOrder) || parsedOrder < 0) {
      setError('Display order must be a non-negative whole number.');
      return;
    }
    try {
      await onSave({
        title: title.trim(),
        subtitle: subtitle.trim(),
        image: cardType === 'cta' ? image.trim() || CTA_IMAGE_FALLBACK : image.trim(),
        href: href.trim(),
        cardType,
        buttonLabel: buttonLabel.trim(),
        sortOrder: parsedOrder,
        isActive,
      });
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save this card.');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none';
  const labelClass = 'mb-1.5 block text-xs font-semibold text-[#3B2117]';

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]"
    >
      <div>
        <h2 className="font-semibold text-[#3B2117]">
          {card ? 'Edit wedding function' : 'Add wedding function'}
        </h2>
        <p className="mt-1 text-xs text-[#8C6D5E]">
          Choose an image card or a text-led call to action, then select its destination.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-[#FDE9E7] px-3 py-2 text-sm text-[#A83227]">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className={labelClass}>Title</span>
          <input required maxLength={100} value={title} onChange={(event) => setTitle(event.target.value)} className={inputClass} />
        </label>
        <label>
          <span className={labelClass}>Subtitle</span>
          <input maxLength={180} value={subtitle} onChange={(event) => setSubtitle(event.target.value)} className={inputClass} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className={labelClass}>Card style</span>
          <select
            value={cardType}
            onChange={(event) =>
              setCardType(event.currentTarget.value === 'cta' ? 'cta' : 'image')
            }
            className={inputClass}
          >
            <option value="image">Image card</option>
            <option value="cta">Call-to-action card</option>
          </select>
        </label>
        {cardType === 'cta' && (
          <label>
            <span className={labelClass}>Button label</span>
            <input
              required
              maxLength={32}
              value={buttonLabel}
              onChange={(event) => setButtonLabel(event.target.value)}
              className={inputClass}
            />
          </label>
        )}
      </div>

      {cardType === 'image' ? (
        <>
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <label>
              <span className={labelClass}>Image URL</span>
              <input required value={image} onChange={(event) => setImage(event.target.value)} className={inputClass} />
            </label>
            <label className="self-end">
              <span className="sr-only">Upload image file</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                disabled={uploading || busy}
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  if (file) void uploadImage(file);
                  event.currentTarget.value = '';
                }}
                className="block w-full max-w-[260px] text-xs text-[#7A5B4C] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F1DFD0] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#5A2E1B] hover:file:bg-[#EAD8C7] disabled:opacity-60"
              />
              <span className="mt-1 block text-[11px] text-[#8C6D5E]">
                {uploading ? 'Uploading image…' : 'JPEG, PNG, WebP or AVIF · up to 5 MB'}
              </span>
            </label>
          </div>

          {image && (
            <img
              src={image}
              alt="Card image preview"
              className="h-28 w-24 rounded-lg border border-[#EAE0D5] object-cover"
            />
          )}
        </>
      ) : (
        <p className="rounded-xl border border-[#E6D6B6] bg-[#FAF7F1] px-4 py-3 text-xs text-[#6B5D53]">
          This card uses the text-led bridal call-to-action design and does not display an image.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
        <label>
          <span className={labelClass}>Destination URL</span>
          <input
            required
            value={href}
            onChange={(event) => setHref(event.target.value)}
            placeholder="/collections/bridal-atelier"
            className={inputClass}
          />
        </label>
        <label>
          <span className={labelClass}>Display order</span>
          <input
            required
            type="number"
            min={0}
            step={1}
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#5A3E31]">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
          className="h-4 w-4 accent-[#5A2E1B]"
        />
        Show this card on the homepage
      </label>

      <div className="flex flex-wrap gap-2 border-t border-[#F2E8DE] pt-4">
        <button
          type="submit"
          disabled={busy || uploading}
          className="rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#462214] disabled:cursor-wait disabled:opacity-60"
        >
          {busy ? 'Saving…' : card ? 'Save changes' : 'Add function'}
        </button>
        <button
          type="button"
          disabled={busy || uploading}
          onClick={onCancel}
          className="rounded-xl border border-[#E4D5C7] px-4 py-2.5 text-sm font-semibold text-[#5A3E31] transition hover:bg-[#FAF7F3] disabled:opacity-60"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

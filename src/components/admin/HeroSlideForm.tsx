'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { HeroSlide } from '@/types/heroSlide';
import type { HeroSlideInput } from '@/services/heroSlideService';

interface HeroSlideFormProps {
  slide: HeroSlide | null;
  defaultSortOrder: number;
  busy: boolean;
  onCancel: () => void;
  onSave: (input: HeroSlideInput) => Promise<void>;
}

const inputClass =
  'w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none';
const labelClass = 'mb-1.5 block text-xs font-semibold text-[#3B2117]';

export function HeroSlideForm({
  slide,
  defaultSortOrder,
  busy,
  onCancel,
  onSave,
}: HeroSlideFormProps) {
  const [image, setImage] = useState(slide?.image ?? '');
  const [imagePublicId, setImagePublicId] = useState(slide?.imagePublicId ?? '');
  const [imagePosition, setImagePosition] = useState(slide?.imagePosition ?? 'center center');
  const [imageScale, setImageScale] = useState(String(slide?.imageScale ?? 100));
  const [title, setTitle] = useState(slide?.title ?? '');
  const [subtitle, setSubtitle] = useState(slide?.subtitle ?? '');
  const [tagline, setTagline] = useState(slide?.tagline ?? '');
  const [buttonText, setButtonText] = useState(slide?.buttonText ?? 'Shop the Collection');
  const [buttonLink, setButtonLink] = useState(slide?.buttonLink ?? '/shop');
  const [sortOrder, setSortOrder] = useState(String(slide?.sortOrder ?? defaultSortOrder));
  const [isActive, setIsActive] = useState(slide?.isActive ?? true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File) => {
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
      setError('Use a JPEG, PNG, WebP, or AVIF image.');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError('Image size must be 20 MB or smaller.');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/upload', {
        method: 'POST',
        credentials: 'same-origin',
        body: formData,
      });
      const result = (await response.json()) as {
        url?: string;
        publicId?: string;
        error?: string;
      };
      if (!response.ok || !result.url || !result.publicId) {
        throw new Error(result.error || 'Could not upload this image.');
      }
      setImage(result.url);
      setImagePublicId(result.publicId);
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
    const parsedScale = Number(imageScale);
    if (!Number.isInteger(parsedScale) || parsedScale < 100 || parsedScale > 150) {
      setError('Image size must be between 100% and 150%.');
      return;
    }
    if (!image.trim()) {
      setError('Choose or upload an image before saving.');
      return;
    }

    try {
      await onSave({
        image: image.trim(),
        imagePublicId,
        imagePosition,
        imageScale: Number(imageScale),
        title: title.trim(),
        subtitle: subtitle.trim(),
        tagline: tagline.trim(),
        buttonText: buttonText.trim(),
        buttonLink: buttonLink.trim(),
        sortOrder: parsedOrder,
        isActive,
      });
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save this slide.');
    }
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]"
    >
      <div>
        <h2 className="font-semibold text-[#3B2117]">
          {slide ? 'Edit hero slide' : 'Add hero slide'}
        </h2>
        <p className="mt-1 text-xs text-[#8C6D5E]">
          Upload an image or enter its URL. Hero slides are saved to the database.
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
          <input required maxLength={160} value={title} onChange={(event) => setTitle(event.target.value)} className={inputClass} />
        </label>
        <label>
          <span className={labelClass}>Tagline</span>
          <input maxLength={120} value={tagline} onChange={(event) => setTagline(event.target.value)} className={inputClass} />
        </label>
      </div>

      <label className="block">
        <span className={labelClass}>Subtitle</span>
        <textarea
          maxLength={300}
          rows={2}
          value={subtitle}
          onChange={(event) => setSubtitle(event.target.value)}
          className={inputClass}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <label>
          <span className={labelClass}>Image URL</span>
          <input
            required
            type="text"
            value={image}
            placeholder="https://… or /images/…"
            onChange={(event) => {
              setImage(event.target.value);
              setImagePublicId('');
            }}
            className={inputClass}
          />
        </label>
        <label className="self-end">
          <span className="sr-only">Upload hero image</span>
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
            {uploading ? 'Uploading image…' : 'JPEG, PNG, WebP or AVIF · up to 20 MB'}
          </span>
        </label>
      </div>

      {image && (
        <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[#EAE0D5] bg-[#F1DFD0]">
          <Image
            src={image}
            alt={title || 'Hero slide preview'}
            fill
            sizes="(max-width: 640px) 100vw, 600px"
            className="object-cover"
            style={{
              objectPosition: imagePosition,
              transform: `scale(${Number(imageScale || 100) / 100})`,
              transformOrigin: imagePosition,
            }}
          />
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className={labelClass}>Image size</span>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={100}
              max={150}
              step={1}
              value={imageScale}
              onChange={(event) => setImageScale(event.target.value)}
              className="h-2 flex-1 accent-[#5A2E1B]"
            />
            <span className="w-14 rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-2 py-2 text-center text-xs font-semibold text-[#5A3E31]">
              {imageScale}%
            </span>
          </div>
        </label>
        <label>
          <span className={labelClass}>Image position</span>
          <select
            value={imagePosition}
            onChange={(event) => setImagePosition(event.target.value)}
            className={inputClass}
          >
            <option value="center top">Center top</option>
            <option value="center center">Center</option>
            <option value="center bottom">Center bottom</option>
            <option value="left center">Left center</option>
            <option value="left top">Left top</option>
            <option value="right center">Right center</option>
            <option value="right top">Right top</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className={labelClass}>Button text</span>
          <input required maxLength={80} value={buttonText} onChange={(event) => setButtonText(event.target.value)} className={inputClass} />
        </label>
        <label>
          <span className={labelClass}>Button link</span>
          <input required maxLength={2048} value={buttonLink} onChange={(event) => setButtonLink(event.target.value)} className={inputClass} />
        </label>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-5">
          <label>
            <span className={labelClass}>Sort order</span>
            <input
              type="number"
              min={0}
              step={1}
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              className={`${inputClass} w-28`}
            />
          </label>
          <label className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-[#3B2117]">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
              className="h-4 w-4 accent-[#5A2E1B]"
            />
            Active
          </label>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy || uploading}
            className="rounded-xl border border-[#E4D5C7] bg-white px-4 py-2.5 text-sm font-semibold text-[#5A3E31] hover:bg-[#FAF7F3] disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy || uploading}
            className="rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-sm font-semibold text-[#FFF8F1] hover:bg-[#462214] disabled:opacity-60"
          >
            {busy ? 'Saving…' : slide ? 'Save changes' : 'Add slide'}
          </button>
        </div>
      </div>
    </form>
  );
}

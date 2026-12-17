'use client';

import { useState } from 'react';
import { HeroSlideImageFrame } from '@/components/home/HeroSlideImageFrame';
import type { HeroSlide } from '@/types/heroSlide';
import type { HeroSlideInput } from '@/services/heroSlideService';
import { uploadAdminImage } from '@/lib/adminImageUpload';

interface HeroSlideFormProps {
  slide: HeroSlide | null;
  busy: boolean;
  onCancel: () => void;
  onSave: (input: HeroSlideInput) => Promise<void>;
}

const inputClass =
  'w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none';
const labelClass = 'mb-1.5 block text-xs font-semibold text-[#3B2117]';

export function HeroSlideForm({ slide, busy, onCancel, onSave }: HeroSlideFormProps) {
  const [image, setImage] = useState(slide?.image ?? '');
  const [imagePublicId, setImagePublicId] = useState(slide?.imagePublicId ?? '');
  const [imagePosition, setImagePosition] = useState(slide?.imagePosition ?? 'center center');
  const [mobileImage, setMobileImage] = useState(slide?.mobileImage ?? '');
  const [mobileImagePublicId, setMobileImagePublicId] = useState(
    slide?.mobileImagePublicId ?? ''
  );
  const [mobileImagePosition, setMobileImagePosition] = useState(
    slide?.mobileImagePosition ?? 'center center'
  );
  const [imageScale, setImageScale] = useState(String(slide?.imageScale ?? 100));
  const [desktopWidth, setDesktopWidth] = useState(String(slide?.desktopWidth ?? 1600));
  const [desktopHeight, setDesktopHeight] = useState(String(slide?.desktopHeight ?? 900));
  const [mobileWidth, setMobileWidth] = useState(String(slide?.mobileWidth ?? 400));
  const [mobileHeight, setMobileHeight] = useState(String(slide?.mobileHeight ?? 225));
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const previewSize = (value: string, fallback: number) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 100 && parsed <= 8192 ? parsed : fallback;
  };
  const previewDesktopWidth = previewSize(desktopWidth, 1600);
  const previewDesktopHeight = previewSize(desktopHeight, 900);
  const previewMobileWidth = previewSize(mobileWidth, 400);
  const previewMobileHeight = previewSize(mobileHeight, 225);

  const uploadImage = async (file: File, target: 'desktop' | 'mobile') => {
    setUploading(true);
    setUploadProgress(0);
    setError(null);
    try {
      const result = await uploadAdminImage(file, { onProgress: setUploadProgress });
      if (target === 'desktop') {
        setImage(result.url);
        setImagePublicId(result.publicId);
      } else {
        setMobileImage(result.url);
        setMobileImagePublicId(result.publicId);
        if (Number(mobileWidth) / Number(mobileHeight) > 1) {
          setMobileWidth('400');
          setMobileHeight('480');
        }
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Could not upload this image.');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (!image.trim()) {
      setError('Choose or upload an image before saving.');
      return;
    }

    const areas = [
      { label: 'Desktop', width: Number(desktopWidth), height: Number(desktopHeight) },
      { label: 'Mobile', width: Number(mobileWidth), height: Number(mobileHeight) },
    ];
    for (const area of areas) {
      if (
        !Number.isInteger(area.width) ||
        !Number.isInteger(area.height) ||
        area.width < 100 ||
        area.height < 100 ||
        area.width > 8192 ||
        area.height > 8192
      ) {
        setError(`${area.label} width and height must be whole numbers between 100 and 8192.`);
        return;
      }
      const ratio = area.width / area.height;
      if (ratio < 0.25 || ratio > 4) {
        setError(`${area.label} image area must have an aspect ratio between 1:4 and 4:1.`);
        return;
      }
    }

    try {
      await onSave({
        image: image.trim(),
        imagePublicId,
        imagePosition,
        mobileImage,
        mobileImagePublicId,
        mobileImagePosition,
        imageScale: Number(imageScale),
        desktopWidth: Number(desktopWidth),
        desktopHeight: Number(desktopHeight),
        mobileWidth: Number(mobileWidth),
        mobileHeight: Number(mobileHeight),
      });
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save this image.');
    }
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]"
    >
      <div>
        <h2 className="font-semibold text-[#3B2117]">
          {slide ? 'Edit hero image' : 'Add hero image'}
        </h2>
        <p className="mt-1 text-xs text-[#8C6D5E]">
          Keep the desktop image and optionally upload a portrait-specific image for mobile.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-[#FDE9E7] px-3 py-2 text-sm text-[#A83227]">
          {error}
        </p>
      )}

      <label className="block">
        <span className={labelClass}>Hero image</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          disabled={uploading || busy}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) void uploadImage(file, 'desktop');
            event.currentTarget.value = '';
          }}
          className="block w-full text-xs text-[#7A5B4C] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F1DFD0] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#5A2E1B] hover:file:bg-[#EAD8C7] disabled:opacity-60"
        />
        <span className="mt-1 block text-[11px] text-[#8C6D5E]">
          {uploading ? `Uploading image ${uploadProgress}%` : 'JPEG, PNG, WebP or AVIF · up to 20 MB'}
        </span>
      </label>

      <label className="block">
        <span className={labelClass}>Mobile hero image (optional)</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          disabled={uploading || busy}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) void uploadImage(file, 'mobile');
            event.currentTarget.value = '';
          }}
          className="block w-full text-xs text-[#7A5B4C] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F1DFD0] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#5A2E1B] hover:file:bg-[#EAD8C7] disabled:opacity-60"
        />
        <span className="mt-1 block text-[11px] text-[#8C6D5E]">
          {uploading
            ? `Uploading image ${uploadProgress}%`
            : mobileImage
              ? 'Portrait image used on screens narrower than 640px.'
              : 'Upload a portrait crop to preserve the model and jewellery on mobile. Desktop image remains unchanged.'}
        </span>
        {mobileImage && (
          <button
            type="button"
            onClick={() => {
              setMobileImage('');
              setMobileImagePublicId('');
            }}
            disabled={busy || uploading}
            className="mt-2 text-xs font-semibold text-[#5A2E1B] underline underline-offset-2 disabled:opacity-60"
          >
            Use desktop image on mobile
          </button>
        )}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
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
        <label>
          <span className={labelClass}>Mobile image position</span>
          <select
            value={mobileImagePosition}
            onChange={(event) => setMobileImagePosition(event.target.value)}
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

      <section className="space-y-3 rounded-xl border border-[#EAE0D5] bg-[#FAF7F3] p-4">
        <div>
          <h3 className="text-sm font-semibold text-[#3B2117]">Display area</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[#8C6D5E]">
            Set a responsive display ratio for each screen size. A portrait mobile image avoids
            cropping important details on narrow screens.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <fieldset className="min-w-0 space-y-3 rounded-xl border border-[#E4D5C7] bg-white p-3">
            <legend className="px-1 text-xs font-semibold text-[#3B2117]">Desktop & tablet area</legend>
            <div className="mx-auto w-full max-w-[520px]">
              {image ? (
                <HeroSlideImageFrame
                  image={image}
                  alt="Desktop hero display-area preview"
                  imagePosition={imagePosition}
                  desktopWidth={previewDesktopWidth}
                  desktopHeight={previewDesktopHeight}
                  mobileWidth={previewMobileWidth}
                  mobileHeight={previewMobileHeight}
                  mode="desktop"
                />
              ) : (
                <div
                  className="relative w-full rounded-[20px] bg-[#F1DFD0]"
                  style={{ aspectRatio: `${previewDesktopWidth} / ${previewDesktopHeight}` }}
                />
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label>
                <span className={labelClass}>Width</span>
                <input
                  type="number"
                  min={100}
                  max={8192}
                  step={1}
                  value={desktopWidth}
                  onChange={(event) => setDesktopWidth(event.target.value)}
                  disabled={busy || uploading}
                  className={inputClass}
                />
              </label>
              <label>
                <span className={labelClass}>Height</span>
                <input
                  type="number"
                  min={100}
                  max={8192}
                  step={1}
                  value={desktopHeight}
                  onChange={(event) => setDesktopHeight(event.target.value)}
                  disabled={busy || uploading}
                  className={inputClass}
                />
              </label>
            </div>
            <p className="text-[11px] text-[#8C6D5E]">
              {previewDesktopWidth} × {previewDesktopHeight} · responsive ratio
            </p>
          </fieldset>

          <fieldset className="min-w-0 space-y-3 rounded-xl border border-[#E4D5C7] bg-white p-3">
            <legend className="px-1 text-xs font-semibold text-[#3B2117]">Mobile area</legend>
            <div className="mx-auto w-full max-w-[220px]">
              {mobileImage || image ? (
                <HeroSlideImageFrame
                  image={mobileImage || image}
                  alt="Mobile hero display-area preview"
                  imagePosition={mobileImage ? mobileImagePosition : imagePosition}
                  mobileImage={mobileImage || undefined}
                  mobileImagePosition={mobileImagePosition}
                  desktopWidth={previewDesktopWidth}
                  desktopHeight={previewDesktopHeight}
                  mobileWidth={previewMobileWidth}
                  mobileHeight={previewMobileHeight}
                  mode="mobile"
                />
              ) : (
                <div
                  className="relative w-full rounded-[20px] bg-[#F1DFD0]"
                  style={{ aspectRatio: `${previewMobileWidth} / ${previewMobileHeight}` }}
                />
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label>
                <span className={labelClass}>Width</span>
                <input
                  type="number"
                  min={100}
                  max={8192}
                  step={1}
                  value={mobileWidth}
                  onChange={(event) => setMobileWidth(event.target.value)}
                  disabled={busy || uploading}
                  className={inputClass}
                />
              </label>
              <label>
                <span className={labelClass}>Height</span>
                <input
                  type="number"
                  min={100}
                  max={8192}
                  step={1}
                  value={mobileHeight}
                  onChange={(event) => setMobileHeight(event.target.value)}
                  disabled={busy || uploading}
                  className={inputClass}
                />
              </label>
            </div>
            <p className="text-[11px] text-[#8C6D5E]">
              {previewMobileWidth} × {previewMobileHeight} · responsive ratio
            </p>
          </fieldset>
        </div>
      </section>

      <div className="flex justify-end gap-2">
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
          {busy ? 'Saving…' : slide ? 'Save image' : 'Upload image'}
        </button>
      </div>
    </form>
  );
}

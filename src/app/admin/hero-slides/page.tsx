'use client';

import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { HeroSlideForm } from '@/components/admin/HeroSlideForm';
import { HeroSlideImageFrame } from '@/components/home/HeroSlideImageFrame';
import type { HeroSlide } from '@/types/heroSlide';
import type { HeroSlideInput } from '@/services/heroSlideService';

interface ApiError {
  error?: string;
}

async function readError(response: Response, fallback: string): Promise<Error> {
  const result = (await response.json().catch(() => ({}))) as ApiError;
  return new Error(result.error || fallback);
}

export default function AdminHeroSlidesPage() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);
  const [formSlide, setFormSlide] = useState<HeroSlide | null | undefined>(undefined);
  const [saving, setSaving] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const loadSlides = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/api/admin/hero-slides', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (!response.ok) throw await readError(response, 'Could not load hero slides.');
      const data = (await response.json()) as { slides: HeroSlide[] };
      setSlides(data.slides);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load hero slides.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSlides();
  }, [loadSlides]);

  const saveSlide = async (input: HeroSlideInput) => {
    if (formSlide === undefined) throw new Error('Choose a slide before saving.');
    setSaving(true);
    setFeedback(null);
    try {
      const editing = formSlide !== null;
      const response = await fetch(
        editing
          ? `/api/admin/hero-slides/${encodeURIComponent(formSlide.id)}`
          : '/api/admin/hero-slides',
        {
          method: editing ? 'PUT' : 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        }
      );
      if (!response.ok) throw await readError(response, 'Could not save hero slide.');
      setFormSlide(undefined);
      await loadSlides();
      setFeedback({ message: editing ? 'Hero image updated.' : 'Hero image uploaded.', isError: false });
    } finally {
      setSaving(false);
    }
  };

  const updateSlide = async (slide: HeroSlide, updates: Partial<HeroSlideInput>) => {
    setPendingId(slide.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/hero-slides/${encodeURIComponent(slide.id)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!response.ok) throw await readError(response, 'Could not update hero slide.');
      await loadSlides();
      setFeedback({ message: 'Hero image updated.', isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not update hero slide.',
        isError: true,
      });
    } finally {
      setPendingId(null);
    }
  };

  const deleteSlide = async (slide: HeroSlide) => {
    if (!window.confirm('Delete this hero image? This cannot be undone.')) return;
    setPendingId(slide.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/hero-slides/${encodeURIComponent(slide.id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      if (!response.ok) throw await readError(response, 'Could not delete hero slide.');
      const result = (await response.json()) as {
        assetRetained?: boolean;
        assetCleanupWarning?: string;
      };
      setSlides((current) => current.filter((item) => item.id !== slide.id));
      setFeedback({
        message: result.assetCleanupWarning
          || (result.assetRetained
            ? 'Hero slide deleted. Its image is shared by another section and was retained.'
            : 'Hero slide and its unused Cloudinary image deleted.'),
        isError: Boolean(result.assetCleanupWarning),
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not delete hero slide.',
        isError: true,
      });
    } finally {
      setPendingId(null);
    }
  };

  const moveSlide = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= slides.length) return;
    const reordered = [...slides];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    setPendingId('reorder');
    setFeedback(null);
    try {
      const response = await fetch('/api/admin/hero-slides/reorder', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slideIds: reordered.map((slide) => slide.id) }),
      });
      if (!response.ok) throw await readError(response, 'Could not reorder hero slides.');
      const result = (await response.json()) as { slides: HeroSlide[] };
      setSlides(result.slides);
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not reorder hero slides.',
        isError: true,
      });
      await loadSlides();
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Hero Images"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Hero Images' }]}
        actions={
          <>
            <button
              type="button"
              onClick={() => void loadSlides()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#5A3E31] hover:bg-[#FAF7F3] disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setFormSlide(null)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-sm font-semibold text-[#FFF8F1] hover:bg-[#462214]"
            >
              <Plus className="h-4 w-4" />
              Add image
            </button>
          </>
        }
      />

      {feedback && (
        <p
          role={feedback.isError ? 'alert' : 'status'}
          className={`rounded-xl px-4 py-3 text-sm ${feedback.isError ? 'bg-[#FDE9E7] text-[#A83227]' : 'bg-[#E6F4EA] text-[#226A3E]'}`}
        >
          {feedback.message}
        </p>
      )}

      {formSlide !== undefined && (
        <HeroSlideForm
          key={formSlide?.id ?? 'new'}
          slide={formSlide}
          busy={saving}
          onCancel={() => setFormSlide(undefined)}
          onSave={saveSlide}
        />
      )}

      {loading && slides.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-12 text-center text-sm text-[#7A5B4C]">
          Loading hero slides…
        </div>
      ) : loadError && slides.length === 0 ? (
        <div className="rounded-2xl border border-[#F0D8D4] bg-white px-5 py-8 text-center">
          <p role="alert" className="text-sm text-[#A83227]">{loadError}</p>
        </div>
      ) : slides.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-12 text-center">
          <ImagePlus className="mx-auto h-8 w-8 text-[#BA8E5B]" />
          <p className="mt-3 text-sm font-semibold text-[#3B2117]">No hero slides yet</p>
          <p className="mt-1 text-xs text-[#7A5B4C]">Upload an image to feature it on the homepage.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {slides.map((slide, index) => (
            <article
              key={slide.id}
              className="grid gap-4 rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] sm:grid-cols-[220px_1fr_auto] sm:items-center"
            >
              <HeroSlideImageFrame
                image={slide.image}
                alt={`Hero image ${index + 1}`}
                imagePosition={slide.imagePosition}
                desktopWidth={slide.desktopWidth}
                desktopHeight={slide.desktopHeight}
                mobileWidth={slide.mobileWidth}
                mobileHeight={slide.mobileHeight}
                mode="desktop"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-sm font-semibold text-[#3B2117]">
                    Hero image {index + 1}
                  </h2>
                  <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${slide.isActive ? 'bg-[#E6F4EA] text-[#226A3E]' : 'bg-[#EFE6DC] text-[#6E5346]'}`}>
                    {slide.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="mt-2 text-[11px] text-[#8C6D5E]">
                  Order {slide.sortOrder} · Desktop {slide.desktopWidth} × {slide.desktopHeight} · Mobile {slide.mobileWidth} × {slide.mobileHeight}{slide.mobileImage ? ' · Mobile image set' : ''}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pendingId !== null || index === 0}
                  onClick={() => void moveSlide(index, -1)}
                  aria-label={`Move hero image ${index + 1} up`}
                  className="rounded-lg border border-[#E4D5C7] p-2 text-[#3B2117] hover:bg-[#FAF7F3] disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={pendingId !== null || index === slides.length - 1}
                  onClick={() => void moveSlide(index, 1)}
                  aria-label={`Move hero image ${index + 1} down`}
                  className="rounded-lg border border-[#E4D5C7] p-2 text-[#3B2117] hover:bg-[#FAF7F3] disabled:opacity-40"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={pendingId !== null}
                  onClick={() => void updateSlide(slide, { isActive: !slide.isActive })}
                  aria-pressed={slide.isActive}
                  className="rounded-lg border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#3B2117] hover:bg-[#FAF7F3] disabled:opacity-40"
                >
                  {slide.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  type="button"
                  disabled={pendingId !== null}
                  onClick={() => setFormSlide(slide)}
                  aria-label={`Edit hero image ${index + 1}`}
                  className="rounded-lg border border-[#E4D5C7] p-2 text-[#3B2117] hover:bg-[#FAF7F3] disabled:opacity-40"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={pendingId !== null}
                  onClick={() => void deleteSlide(slide)}
                  aria-label={`Delete hero image ${index + 1}`}
                  className="rounded-lg border border-[#F0D8D4] p-2 text-[#A83227] hover:bg-[#FDE9E7] disabled:opacity-40"
                >
                  {pendingId === slide.id ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

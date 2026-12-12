'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, RotateCcw, Save, UploadCloud } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { ADMIN_IMAGES } from '@/data/adminMockData';
import type { AdminHomepageConfig, HomepageSectionKey } from '@/types/admin';
import { AdminPageHeader } from '@/components/admin/AdminUi';

const SECTION_LABELS: Record<HomepageSectionKey, string> = {
  categories: 'Shop by Category Carousel',
  newArrivals: 'New Arrivals Grid',
  promoBanners: 'Bridal & Eid Promotional Banners',
  bestSellers: 'Best Sellers Grid',
  testimonials: 'Client Testimonials',
};

const STUDIO_IMAGES = Object.entries(ADMIN_IMAGES).map(([key, src]) => ({
  key,
  src,
}));

export default function AdminBannersPage() {
  const {
    homepageConfig,
    categories,
    updateHomepageConfig,
    resetStorefrontDefaults,
    notify,
    openConfirm,
  } = useAdmin();
  const [draft, setDraft] = useState<AdminHomepageConfig>(homepageConfig);

  useEffect(() => {
    setDraft(homepageConfig);
  }, [homepageConfig]);

  const updateHero = (
    idx: number,
    field: 'title' | 'subtitle' | 'ctaLabel' | 'ctaLink' | 'image' | 'active',
    value: string | boolean
  ) => {
    setDraft((prev) => ({
      ...prev,
      heroBanners: prev.heroBanners.map((b, i) =>
        i === idx ? { ...b, [field]: value } : b
      ),
    }));
  };

  const updatePromo = (
    idx: number,
    field: 'title' | 'subtitle' | 'ctaLabel' | 'ctaLink' | 'image' | 'active',
    value: string | boolean
  ) => {
    setDraft((prev) => ({
      ...prev,
      promoBanners: prev.promoBanners.map((b, i) =>
        i === idx ? { ...b, [field]: value } : b
      ),
    }));
  };

  const handleBannerImageFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    kind: 'hero' | 'promo',
    idx: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (kind === 'hero') {
          updateHero(idx, 'image', reader.result);
        } else {
          updatePromo(idx, 'image', reader.result);
        }
        notify('Banner image updated in draft. Click Save Changes to publish.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const toggleFeaturedCategory = (catId: string) => {
    setDraft((prev) => {
      const exists = prev.featuredCategoryIds.includes(catId);
      return {
        ...prev,
        featuredCategoryIds: exists
          ? prev.featuredCategoryIds.filter((id) => id !== catId)
          : [...prev.featuredCategoryIds, catId],
      };
    });
  };

  const moveSection = (idx: number, direction: 'up' | 'down') => {
    setDraft((prev) => {
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.sectionOrder.length) return prev;
      const next = [...prev.sectionOrder];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return { ...prev, sectionOrder: next };
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateHomepageConfig(draft);
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <AdminPageHeader
        title="Banners & Homepage"
        breadcrumbs={[
          { label: 'Dashboard', href: '/admin' },
          { label: 'Banners & Homepage' },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                openConfirm({
                  title: 'Reset Storefront Defaults',
                  message:
                    'Restore all storefront banners, categories, collections, products, and homepage settings back to initial starry defaults?',
                  confirmLabel: 'Reset Defaults',
                  onConfirm: () => resetStorefrontDefaults(),
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4D5C7] bg-white px-4 py-2.5 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED] transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Changes</span>
            </button>
          </>
        }
      />

      {/* Announcement Bar Manager */}
      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#3B2117]">Top Announcement Bar</h2>
            <p className="text-xs text-[#7A5B4C]">
              Controls the espresso ribbon displayed across the very top of the storefront.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-3 py-1.5 text-xs font-semibold text-[#3B2117] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.announcementBarEnabled}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  announcementBarEnabled: e.target.checked,
                }))
              }
              className="h-4 w-4 accent-[#5A2E1B]"
            />
            <span>Show Announcement Bar</span>
          </label>
        </div>
        <input
          type="text"
          value={draft.announcementBarText}
          onChange={(e) =>
            setDraft((prev) => ({ ...prev, announcementBarText: e.target.value }))
          }
          placeholder="Free Delivery All Over Pakistan on Orders Above Rs. 3,000"
          className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
        />
      </div>

      {/* Hero Banner Carousel Slides */}
      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-4">
        <h2 className="text-base font-bold text-[#3B2117]">Hero Banner Slides</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {draft.heroBanners.map((slide, idx) => (
            <div
              key={slide.id}
              className="rounded-2xl border border-[#EFE5DA] bg-[#FAF7F3] p-4 space-y-3"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[#EAE0D5]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <label className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#3B2117] shadow cursor-pointer">
                  <input
                    type="checkbox"
                    checked={slide.active}
                    onChange={(e) => updateHero(idx, 'active', e.target.checked)}
                    className="h-3.5 w-3.5 accent-[#5A2E1B]"
                  />
                  Active
                </label>
                <label className="absolute left-2 bottom-2 inline-flex items-center gap-1 rounded-lg bg-[#3B2117]/85 px-2.5 py-1 text-[10px] font-semibold text-[#FFF8F1] shadow cursor-pointer hover:bg-[#5A2E1B]">
                  <UploadCloud className="h-3 w-3" />
                  <span>Change Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleBannerImageFile(e, 'hero', idx)}
                    className="sr-only"
                  />
                </label>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {STUDIO_IMAGES.slice(0, 6).map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => updateHero(idx, 'image', preset.src)}
                    className={`h-7 w-7 shrink-0 overflow-hidden rounded-md border cursor-pointer ${
                      slide.image === preset.src
                        ? 'border-[#5A2E1B] ring-1 ring-[#D8B878]'
                        : 'border-[#EAE0D5] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={preset.src}
                      alt={preset.key}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#5A3E31] mb-1">
                  Headline
                </label>
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => updateHero(idx, 'title', e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#5A3E31] mb-1">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={slide.subtitle}
                  onChange={(e) => updateHero(idx, 'subtitle', e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#5A3E31] mb-1">
                    CTA Button
                  </label>
                  <input
                    type="text"
                    value={slide.ctaLabel}
                    onChange={(e) => updateHero(idx, 'ctaLabel', e.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-white px-2.5 py-1.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5A3E31] mb-1">
                    Target Link
                  </label>
                  <input
                    type="text"
                    value={slide.ctaLink}
                    onChange={(e) => updateHero(idx, 'ctaLink', e.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-white px-2.5 py-1.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Promotional Banners */}
      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-4">
        <h2 className="text-base font-bold text-[#3B2117]">Promotional Banners</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {draft.promoBanners.map((promo, idx) => (
            <div
              key={promo.id}
              className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[#EFE5DA] bg-[#FAF7F3] p-4"
            >
              <div className="relative h-28 w-full sm:w-36 shrink-0 overflow-hidden rounded-xl border border-[#EAE0D5]">
                <img
                  src={promo.image}
                  alt={promo.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <label className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-center gap-1 rounded-lg bg-[#3B2117]/85 py-1 text-[10px] font-semibold text-[#FFF8F1] cursor-pointer hover:bg-[#5A2E1B]">
                  <UploadCloud className="h-3 w-3" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleBannerImageFile(e, 'promo', idx)}
                    className="sr-only"
                  />
                </label>
              </div>
              <div className="flex-1 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3B2117]">
                    Promo Banner #{idx + 1}
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5A3E31] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promo.active}
                      onChange={(e) => updatePromo(idx, 'active', e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#5A2E1B]"
                    />
                    Active
                  </label>
                </div>
                <input
                  type="text"
                  value={promo.title}
                  onChange={(e) => updatePromo(idx, 'title', e.target.value)}
                  placeholder="Title"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B2117]"
                />
                <input
                  type="text"
                  value={promo.subtitle}
                  onChange={(e) => updatePromo(idx, 'subtitle', e.target.value)}
                  placeholder="Subtitle"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={promo.ctaLabel}
                    onChange={(e) => updatePromo(idx, 'ctaLabel', e.target.value)}
                    placeholder="CTA Label"
                    className="w-full rounded-xl border border-[#E4D5C7] bg-white px-2.5 py-1.5 text-xs text-[#3B2117]"
                  />
                  <input
                    type="text"
                    value={idx === 0 ? '/collections/bridal' : '/sale'}
                    aria-label={`${promo.title} destination`}
                    readOnly
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#F5ECE2] px-2.5 py-1.5 text-xs text-[#5A3E31]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Merchandising Sections & Section Order */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-3.5">
          <h2 className="text-base font-bold text-[#3B2117]">
            Homepage Sections & Newsletter
          </h2>

          {/* Categories Section */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show Category Showcase Section</span>
              <input
                type="checkbox"
                checked={draft.showCategories}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, showCategories: e.target.checked }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <input
              type="text"
              value={draft.categoriesTitle}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, categoriesTitle: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
          </div>

          {/* New Arrivals */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show New Arrivals Section</span>
              <input
                type="checkbox"
                checked={draft.showNewArrivals}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, showNewArrivals: e.target.checked }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <input
              type="text"
              value={draft.newArrivalsTitle}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, newArrivalsTitle: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
          </div>

          {/* Best Sellers */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show Best Sellers Section</span>
              <input
                type="checkbox"
                checked={draft.showBestSellers}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, showBestSellers: e.target.checked }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <input
              type="text"
              value={draft.bestSellersTitle}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, bestSellersTitle: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
          </div>

          {/* Featured Products */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show Featured Collection Row</span>
              <input
                type="checkbox"
                checked={draft.showFeaturedProducts}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, showFeaturedProducts: e.target.checked }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <input
              type="text"
              value={draft.featuredProductsTitle}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, featuredProductsTitle: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
          </div>

          {/* Testimonials */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show Customer Testimonials Section</span>
              <input
                type="checkbox"
                checked={draft.showTestimonials}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, showTestimonials: e.target.checked }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <input
              type="text"
              value={draft.testimonialsTitle}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, testimonialsTitle: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
          </div>

          {/* Sale Spotlight */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show Eid & Bridal Sale Promo Banners</span>
              <input
                type="checkbox"
                checked={draft.showSaleBanner}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, showSaleBanner: e.target.checked }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <input
              type="text"
              value={draft.saleHeading}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, saleHeading: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
          </div>

          {/* Newsletter */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show Newsletter Banner</span>
              <input
                type="checkbox"
                checked={draft.showNewsletter}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, showNewsletter: e.target.checked }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <input
              type="text"
              value={draft.newsletterTitle}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, newsletterTitle: e.target.value }))
              }
              placeholder="Newsletter Heading"
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
            <input
              type="text"
              value={draft.newsletterSubtitle}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, newsletterSubtitle: e.target.value }))
              }
              placeholder="Newsletter Subtitle"
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
          </div>
        </div>

        {/* Right Column: Featured Categories + Section Display Order + Footer Copy */}
        <div className="lg:col-span-6 space-y-5">
          {/* Featured Categories Selection */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#3B2117]">Featured Categories</h2>
              <span className="text-xs font-semibold text-[#7A5B4C] tabular-nums">
                {draft.featuredCategoryIds.length} selected
              </span>
            </div>
            <p className="text-xs text-[#7A5B4C]">
              Select which categories appear in the “Shop by Category” storefront row.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-h-72 overflow-y-auto pr-1">
              {categories.map((cat) => {
                const selected = draft.featuredCategoryIds.includes(cat.id);
                return (
                  <label
                    key={cat.id}
                    className={`flex items-center justify-between rounded-xl border p-2.5 cursor-pointer transition ${
                      selected
                        ? 'border-[#5A2E1B] bg-[#FAF4ED]'
                        : 'border-[#EFE5DA] bg-white hover:bg-[#FAF7F3]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 rounded-lg object-cover border border-[#EAE0D5]"
                      />
                      <span className="truncate text-xs font-semibold text-[#3B2117]">
                        {cat.name}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleFeaturedCategory(cat.id)}
                      className="h-4 w-4 accent-[#5A2E1B]"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Section Order */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-3">
            <h2 className="text-base font-bold text-[#3B2117]">Homepage Section Order</h2>
            <p className="text-xs text-[#7A5B4C]">
              Arrange the vertical order of sections rendered below the Hero Banner.
            </p>
            <div className="space-y-2">
              {draft.sectionOrder.map((secKey, idx) => (
                <div
                  key={secKey}
                  className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#5A2E1B] text-[11px] font-bold text-[#FFF8F1] tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-[#3B2117]">
                      {SECTION_LABELS[secKey] ?? secKey}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveSection(idx, 'up')}
                      aria-label={`Move ${SECTION_LABELS[secKey]} up`}
                      className="rounded-lg border border-[#E4D5C7] bg-white p-1.5 text-[#3B2117] disabled:opacity-35 hover:bg-[#5A2E1B] hover:text-white cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === draft.sectionOrder.length - 1}
                      onClick={() => moveSection(idx, 'down')}
                      aria-label={`Move ${SECTION_LABELS[secKey]} down`}
                      className="rounded-lg border border-[#E4D5C7] bg-white p-1.5 text-[#3B2117] disabled:opacity-35 hover:bg-[#5A2E1B] hover:text-white cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Copy Control */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-3">
            <h2 className="text-base font-bold text-[#3B2117]">Footer Tagline & Notes</h2>
            <div>
              <label className="block text-[11px] font-semibold text-[#5A3E31] mb-1">
                Brand Tagline
              </label>
              <textarea
                rows={2}
                value={draft.footerTagline}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, footerTagline: e.target.value }))
                }
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#5A3E31] mb-1">
                  Copyright Text
                </label>
                <input
                  type="text"
                  value={draft.footerCopyrightText}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      footerCopyrightText: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#5A3E31] mb-1">
                  Footer Origin Note
                </label>
                <input
                  type="text"
                  value={draft.footerOriginNote}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, footerOriginNote: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

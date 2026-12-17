'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, RotateCcw, Save, UploadCloud } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import type { AdminHomepageConfig, HomepageSectionKey } from '@/types/admin';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { uploadAdminImage } from '@/lib/adminImageUpload';
import {
  isCategoryFeatured,
  toggleFeaturedCategory as toggleHomepageCategorySelection,
} from '@/lib/categorySelection';

const SECTION_LABELS: Record<HomepageSectionKey, string> = {
  categories: 'Shop by Category Carousel',
  newArrivals: 'New Arrivals Grid',
  promoBanners: 'Bridal & Eid Promotional Banners',
  bestSellers: 'Discover Something New Grid',
  testimonials: 'Client Testimonials',
};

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
  const [uploadingBanner, setUploadingBanner] = useState<number | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(homepageConfig);
  }, [homepageConfig]);

  const updatePromo = (
    idx: number,
    field: 'title' | 'subtitle' | 'ctaLabel' | 'ctaLink' | 'image' | 'imagePublicId' | 'active',
    value: string | boolean
  ) => {
    setDraft((prev) => ({
      ...prev,
      promoBanners: prev.promoBanners.map((b, i) =>
        i === idx ? { ...b, [field]: value } : b
      ),
    }));
  };

  const handleBannerImageFile = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    setUploadingBanner(idx);
    setUploadProgress(0);
    void (async () => {
      try {
        const uploaded = await uploadAdminImage(file, { onProgress: setUploadProgress });
        updatePromo(idx, 'image', uploaded.url);
        updatePromo(idx, 'imagePublicId', uploaded.publicId);
        notify('Banner image uploaded to Cloudinary. Click Save Changes to publish.');
      } catch (error) {
        notify(
          error instanceof Error ? error.message : 'Could not upload the banner image.',
          'warning'
        );
      } finally {
        setUploadingBanner(null);
        setUploadProgress(0);
      }
    })();
  };

  const toggleFeaturedCategory = (catId: string) => {
    const category = categories.find((item) => item.id === catId);
    if (!category) return;
    setDraft((prev) => ({
      ...prev,
      featuredCategoryIds: toggleHomepageCategorySelection(
        category,
        prev.featuredCategoryIds
      ),
    }));
  };

  const showcaseCategories = categories.filter(
    (category) =>
      category.isActive &&
      (category.audience === 'Women' || category.audience === 'Men')
  );
  const selectedShowcaseCategories = showcaseCategories.filter((category) =>
    isCategoryFeatured(category, draft.featuredCategoryIds)
  );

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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateHomepageConfig(draft);
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not save homepage banners.',
        'warning'
      );
    } finally {
      setSaving(false);
    }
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
              disabled={saving || uploadingBanner !== null}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer disabled:cursor-wait disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? 'Saving…' : 'Save Changes'}</span>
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
              Controls the orange rotating ribbon displayed at the very top of the storefront.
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
          placeholder="Discover the Starry Jewellery collection"
          className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
        />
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
                  <span>
                    {uploadingBanner === idx ? `Uploading ${uploadProgress}%` : 'Upload'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    disabled={uploadingBanner !== null}
                    onChange={(e) => handleBannerImageFile(e, idx)}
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
                    value={idx === 0 ? '/collections/bridal-atelier' : '/sale'}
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
            <label
              htmlFor="homepage-categories-eyebrow"
              className="block text-[11px] font-semibold text-[#7A5B4C]"
            >
              Section eyebrow
            </label>
            <input
              id="homepage-categories-eyebrow"
              type="text"
              value={draft.categoriesEyebrow}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, categoriesEyebrow: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
            <label
              htmlFor="homepage-categories-title"
              className="block text-[11px] font-semibold text-[#7A5B4C]"
            >
              Section heading
            </label>
            <input
              id="homepage-categories-title"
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

          {/* Discover Something New */}
          <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-3.5 space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-[#3B2117] cursor-pointer">
              <span>Show Discover Something New Section</span>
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
              aria-label="Discover Something New heading"
              placeholder="Section heading"
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
            <input
              type="text"
              value={draft.bestSellersLinkText}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, bestSellersLinkText: e.target.value }))
              }
              aria-label="Discover Something New link label"
              placeholder="Explore all arrivals"
              className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs text-[#3B2117]"
            />
            <input
              type="text"
              value={draft.bestSellersLinkHref}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, bestSellersLinkHref: e.target.value }))
              }
              aria-label="Discover Something New link destination"
              placeholder="/shop?filter=new"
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
                {selectedShowcaseCategories.length} selected
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#7A5B4C]">
                Select exactly which categories appear in the storefront row.
              </p>
              <Link
                href="/admin/categories"
                className="text-xs font-semibold text-[#5A2E1B] underline underline-offset-2 hover:text-[#9A7026]"
              >
                Edit or delete categories
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-h-72 overflow-y-auto pr-1">
              {showcaseCategories.map((cat) => {
                const selected = isCategoryFeatured(cat, draft.featuredCategoryIds);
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

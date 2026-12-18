'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Pencil } from 'lucide-react';
import { MAX_CATEGORY_IMAGE_BYTES } from '@/lib/adminImageUpload';
import { DELETED_IMAGE_FALLBACK } from '@/lib/cloudinaryImage';
import type { StoreCollection } from '@/services/collectionService';
import { BRIDAL_ROOT_COLLECTION_SLUG } from '@/lib/bridalCatalog';
import {
  bridalAdminRequest,
  BridalImageUpload,
  BridalNotice,
  BridalPageHeader,
  bridalButtonClass,
  bridalInputClass,
} from './BridalAdminShared';

type BannerForm = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  isActive: boolean;
};

export default function BridalBannersManager() {
  const [banners, setBanners] = useState<StoreCollection[]>([]);
  const [form, setForm] = useState<BannerForm | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function loadBanners() {
    const result = await bridalAdminRequest<{ banners: StoreCollection[] }>('/api/admin/bridal/banners');
    setBanners(result.banners);
  }

  useEffect(() => {
    let active = true;
    loadBanners()
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Could not load Bridal banners.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function editBanner(banner: StoreCollection) {
    setForm({
      id: banner.id,
      name: banner.name,
      subtitle: banner.subtitle,
      description: banner.description,
      image: banner.image,
      isActive: banner.isActive,
    });
  }

  async function saveBanner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setError('');
    try {
      const result = await bridalAdminRequest<{ cleanupWarning?: string }>('/api/admin/bridal/banners', {
        method: 'PUT',
        body: JSON.stringify(form),
      });
      await loadBanners();
      setForm(null);
      setSuccess(result.cleanupWarning || 'Bridal banner updated.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not update Bridal banner.');
    } finally {
      setSaving(false);
    }
  }

  const rootBanner = banners.find((banner) => banner.slug === BRIDAL_ROOT_COLLECTION_SLUG);
  const occasionBanners = banners.filter((banner) => banner.slug !== BRIDAL_ROOT_COLLECTION_SLUG);

  return (
    <div className="mx-auto max-w-7xl">
      <BridalPageHeader
        title="Bridal Banners"
        description="Manage the hero banner and imagery already attached to the Bridal collection and wedding occasions."
      />
      <BridalNotice error={error} success={success} />
      {loading ? (
        <p role="status" className="rounded-2xl border border-[#E8DCCB] bg-white p-8 text-sm text-[#7A5B4C]">Loading Bridal banners…</p>
      ) : banners.length ? (
        <>
          {rootBanner && (
            <section className="mb-6 overflow-hidden rounded-2xl border border-[#D8C5B2] bg-white shadow-sm">
              <img src={rootBanner.image} alt={rootBanner.name} className="h-52 w-full object-cover sm:h-72" />
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#A16D3C]">Storefront hero banner</p>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#3B2117]">{rootBanner.name}</h2>
                  <p className="mt-1 text-xs text-[#806B5C]">{rootBanner.subtitle}</p>
                </div>
                <button type="button" onClick={() => editBanner(rootBanner)} className={bridalButtonClass}><Pencil className="mr-2 h-4 w-4" /> Edit hero banner</button>
              </div>
            </section>
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {occasionBanners.map((banner) => (
              <article key={banner.id} className="overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-sm">
                <img src={banner.image} alt={banner.name} className="aspect-[16/10] w-full object-cover" />
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-semibold text-[#3B2117]">{banner.name}</h2>
                    <p className="mt-1 text-xs text-[#8A7363]">{banner.isActive ? 'Visible' : 'Inactive'}</p>
                  </div>
                  <button type="button" onClick={() => editBanner(banner)} className="rounded-lg border border-[#D8C5B2] p-2 text-[#5A3E31]" aria-label={`Edit ${banner.name} banner`}><Pencil className="h-4 w-4" /></button>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#D8C5B2] bg-white p-10 text-center text-sm text-[#806B5C]">No Bridal collections or banners were found.</p>
      )}
      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#21140F]/55 p-3 sm:p-6">
          <form onSubmit={saveBanner} className="max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#FFFCF8] p-5 shadow-2xl sm:p-7">
            <h2 className="mb-5 font-serif text-2xl font-semibold text-[#3B2117]">Edit Bridal banner</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Banner title *</span>
                <input required minLength={2} className={bridalInputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Subtitle</span>
                <input className={bridalInputClass} value={form.subtitle} onChange={(event) => setForm({ ...form, subtitle: event.target.value })} />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Description</span>
                <textarea rows={3} className={bridalInputClass} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
              </label>
              <div>
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Banner image *</span>
                <BridalImageUpload
                  image={form.image}
                  folder="starry-jewellery/wedding/bridal-banners"
                  maxBytes={MAX_CATEGORY_IMAGE_BYTES}
                  onChange={(image) => setForm({ ...form, image })}
                  onRemove={() => setForm({ ...form, image: DELETED_IMAGE_FALLBACK })}
                  removeLabel="Use default image"
                />
              </div>
              {form.id !== rootBanner?.id && (
                <label className="flex items-center gap-2 text-sm text-[#5A3E31]">
                  <input type="checkbox" checked={form.isActive} onChange={(event) => setForm({ ...form, isActive: event.target.checked })} />
                  Active
                </label>
              )}
            </div>
            <div className="mt-6 flex justify-end gap-2 border-t border-[#EFE5DA] pt-4">
              <button type="button" onClick={() => setForm(null)} className="rounded-lg border border-[#D8C5B2] px-4 py-2.5 text-sm font-semibold text-[#5A3E31]">Cancel</button>
              <button type="submit" disabled={saving || !form.image} className={bridalButtonClass}>{saving ? 'Saving…' : 'Save banner'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

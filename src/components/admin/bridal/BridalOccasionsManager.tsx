'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { MAX_CATEGORY_IMAGE_BYTES } from '@/lib/adminImageUpload';
import { DELETED_IMAGE_FALLBACK } from '@/lib/cloudinaryImage';
import type { StoreCollection } from '@/services/collectionService';
import {
  bridalAdminRequest,
  BridalImageUpload,
  BridalNotice,
  BridalPageHeader,
  bridalButtonClass,
  bridalInputClass,
} from './BridalAdminShared';

type OccasionForm = {
  id?: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  isActive: boolean;
};

const emptyForm: OccasionForm = {
  name: '',
  subtitle: '',
  description: '',
  image: '',
  isActive: true,
};

export default function BridalOccasionsManager() {
  const [occasions, setOccasions] = useState<StoreCollection[]>([]);
  const [form, setForm] = useState<OccasionForm | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function loadOccasions() {
    const result = await bridalAdminRequest<{ occasions: StoreCollection[] }>('/api/admin/bridal/occasions');
    setOccasions(result.occasions);
  }

  useEffect(() => {
    let active = true;
    loadOccasions()
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Could not load wedding occasions.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function editOccasion(occasion: StoreCollection) {
    setForm({
      id: occasion.id,
      name: occasion.name,
      subtitle: occasion.subtitle,
      description: occasion.description,
      image: occasion.image,
      isActive: occasion.isActive,
    });
  }

  async function saveOccasion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setError('');
    try {
      const { id, ...fields } = form;
      const result = await bridalAdminRequest<{ cleanupWarning?: string }>('/api/admin/bridal/occasions', {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify(id ? { id, ...fields } : fields),
      });
      await loadOccasions();
      setForm(null);
      setSuccess(
        result.cleanupWarning ||
          (id ? 'Wedding occasion updated.' : 'Wedding occasion created.')
      );
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save wedding occasion.');
    } finally {
      setSaving(false);
    }
  }

  async function removeOccasion(occasion: StoreCollection) {
    if (!window.confirm(`Delete "${occasion.name}"? This removes the occasion assignment from Bridal products.`)) return;
    try {
      const result = await bridalAdminRequest<{ cleanupWarning?: string }>('/api/admin/bridal/occasions', {
        method: 'DELETE',
        body: JSON.stringify({ id: occasion.id }),
      });
      await loadOccasions();
      setSuccess(result.cleanupWarning || 'Wedding occasion deleted.');
      setError('');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Could not delete wedding occasion.');
    }
  }

  return (
    <div className="mx-auto max-w-7xl">
      <BridalPageHeader
        title="Wedding Occasions"
        description="Manage the wedding events used to organize Bridal products, including Nikkah, Barat, Walima, and Mehndi."
        action={<button type="button" onClick={() => setForm({ ...emptyForm })} className={bridalButtonClass}><Plus className="mr-2 h-4 w-4" /> Add occasion</button>}
      />
      <BridalNotice error={error} success={success} />
      {loading ? (
        <p role="status" className="rounded-2xl border border-[#E8DCCB] bg-white p-8 text-sm text-[#7A5B4C]">Loading wedding occasions…</p>
      ) : occasions.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {occasions.map((occasion) => (
            <article key={occasion.id} className="overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-sm">
              <img src={occasion.image} alt={occasion.name} className="aspect-[16/10] w-full object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#3B2117]">{occasion.name}</h2>
                    <p className="mt-1 text-xs text-[#8A7363]">{occasion.productIds.length} assigned products · {occasion.isActive ? 'Active' : 'Inactive'}</p>
                  </div>
                  <span className="rounded-full bg-[#F8E8E8] px-2.5 py-1 text-[10px] font-semibold text-[#81454A]">Occasion</span>
                </div>
                <p className="mt-2 text-xs text-[#806B5C]">{occasion.subtitle}</p>
                <div className="mt-4 flex justify-end gap-2 border-t border-[#F1E8DE] pt-3">
                  <Link
                    href={`/admin/bridal/products?occasion=${encodeURIComponent(occasion.slug)}`}
                    className="mr-auto rounded-lg bg-[#F5EBDD] px-3 py-1.5 text-xs font-semibold text-[#70452C] hover:bg-[#EEDCC6]"
                  >
                    Manage products
                  </Link>
                  <button type="button" onClick={() => editOccasion(occasion)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8C5B2] px-3 py-1.5 text-xs font-semibold text-[#5A3E31]"><Pencil className="h-3.5 w-3.5" /> Edit</button>
                  <button type="button" onClick={() => void removeOccasion(occasion)} className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50" aria-label={`Delete ${occasion.name}`}><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#D8C5B2] bg-white p-10 text-center text-sm text-[#806B5C]">No wedding occasions configured. Add occasion categories to assign them to Bridal products.</p>
      )}
      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#21140F]/55 p-3 sm:p-6">
          <form onSubmit={saveOccasion} className="max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#FFFCF8] p-5 shadow-2xl sm:p-7">
            <h2 className="mb-5 font-serif text-2xl font-semibold text-[#3B2117]">{form.id ? 'Edit wedding occasion' : 'Add wedding occasion'}</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Occasion name *</span>
                <input required minLength={2} maxLength={100} className={bridalInputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Subtitle</span>
                <input maxLength={220} className={bridalInputClass} value={form.subtitle} onChange={(event) => setForm({ ...form, subtitle: event.target.value })} />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Description</span>
                <textarea maxLength={1000} rows={3} className={bridalInputClass} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
              </label>
              <div>
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Occasion image *</span>
                <BridalImageUpload
                  image={form.image}
                  folder="starry-jewellery/wedding/bridal-occasions"
                  maxBytes={MAX_CATEGORY_IMAGE_BYTES}
                  onChange={(image) => setForm({ ...form, image })}
                  onRemove={() => setForm({ ...form, image: DELETED_IMAGE_FALLBACK })}
                  removeLabel="Use default image"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-[#5A3E31]">
                <input type="checkbox" checked={form.isActive} onChange={(event) => setForm({ ...form, isActive: event.target.checked })} />
                Active
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-2 border-t border-[#EFE5DA] pt-4">
              <button type="button" onClick={() => setForm(null)} className="rounded-lg border border-[#D8C5B2] px-4 py-2.5 text-sm font-semibold text-[#5A3E31]">Cancel</button>
              <button type="submit" disabled={saving || !form.image} className={bridalButtonClass}>{saving ? 'Saving…' : 'Save occasion'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

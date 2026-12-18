'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { MAX_CATEGORY_IMAGE_BYTES } from '@/lib/adminImageUpload';
import type { CategoryInfo } from '@/types/store';
import {
  bridalAdminRequest,
  BridalImageUpload,
  BridalNotice,
  BridalPageHeader,
  bridalButtonClass,
  bridalInputClass,
} from './BridalAdminShared';

type CategoryForm = {
  id?: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
  updatedAt?: string;
};

const emptyForm: CategoryForm = { name: '', description: '', image: '', isActive: true };

export default function BridalCategoriesManager({
  mode = 'categories',
}: {
  mode?: 'categories' | 'styles';
}) {
  const isStyleMode = mode === 'styles';
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [form, setForm] = useState<CategoryForm | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const managedCategories = categories.filter(
    (category) => category.isJewelleryStyle === isStyleMode
  );

  async function loadCategories() {
    const result = await bridalAdminRequest<{ categories: CategoryInfo[] }>('/api/admin/bridal/categories');
    setCategories(result.categories);
  }

  useEffect(() => {
    let active = true;
    loadCategories()
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Could not load Bridal categories.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function editCategory(category: CategoryInfo) {
    if (!category.id) {
      setError('This category is missing its database ID and cannot be edited.');
      return;
    }
    setForm({
      id: category.id,
      name: category.name,
      description: category.description ?? '',
      image: category.image,
      isActive: category.isActive === true,
      updatedAt: category.updatedAt ?? new Date(0).toISOString(),
    });
  }

  async function saveCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setError('');
    try {
      const { id, updatedAt, ...fields } = form;
      await bridalAdminRequest(
        id ? `/api/admin/bridal/categories/${encodeURIComponent(id)}` : '/api/admin/bridal/categories',
        {
          method: id ? 'PUT' : 'POST',
          body: JSON.stringify({
            ...fields,
            ...(id && updatedAt ? { expectedUpdatedAt: updatedAt } : {}),
            isBridalCategory: true,
            isJewelleryStyle: isStyleMode,
            showInMenu: false,
            showOnHomepage: false,
          }),
        }
      );
      await loadCategories();
      setForm(null);
      setSuccess(
        isStyleMode
          ? id
            ? 'Jewellery style updated.'
            : 'Jewellery style created.'
          : id
            ? 'Bridal category updated.'
            : 'Bridal category created.'
      );
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save Bridal category.');
    } finally {
      setSaving(false);
    }
  }

  async function removeCategory(category: CategoryInfo) {
    if (!category.id) {
      setError('This category is missing its database ID and cannot be deleted.');
      return;
    }
    if (
      !window.confirm(
        `Delete "${category.name}"? ${isStyleMode ? 'Styles' : 'Categories'} with assigned products cannot be deleted.`
      )
    ) return;
    try {
      await bridalAdminRequest(`/api/admin/bridal/categories/${encodeURIComponent(category.id)}`, { method: 'DELETE' });
      await loadCategories();
      setSuccess(isStyleMode ? 'Jewellery style deleted.' : 'Bridal category deleted.');
      setError('');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Could not delete Bridal category.');
    }
  }

  return (
    <div className="mx-auto max-w-7xl">
      <BridalPageHeader
        title={isStyleMode ? 'Jewellery Styles' : 'Bridal Categories'}
        description={
          isStyleMode
            ? 'Manage the style pills shown inside the Bridal Collection hero and assign styles to Bridal products.'
            : 'Create Bridal product categories and manage their Cloudinary cover images.'
        }
        action={
          <button type="button" onClick={() => setForm({ ...emptyForm })} className={bridalButtonClass}>
            <Plus className="mr-2 h-4 w-4" /> Add {isStyleMode ? 'style' : 'category'}
          </button>
        }
      />
      <BridalNotice error={error} success={success} />
      {loading ? (
        <p role="status" className="rounded-2xl border border-[#E8DCCB] bg-white p-8 text-sm text-[#7A5B4C]">Loading Bridal categories…</p>
      ) : managedCategories.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {managedCategories.map((category) => (
            <article key={category.id} className="overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-sm">
              {isStyleMode ? (
                <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-[#F5EBDD] to-[#E8D4B8] px-4 text-center">
                  <span className="font-serif text-2xl font-semibold text-[#5A3E31]">{category.name}</span>
                </div>
              ) : (
                category.image ? (
                  <img src={category.image} alt={category.name} className="aspect-[16/10] w-full object-cover" />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-[#FAF5EF] text-xs text-[#8A7363]">
                    No cover image · category inactive
                  </div>
                )
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#3B2117]">{category.name}</h2>
                    <p className="mt-1 text-xs text-[#8A7363]">{category.productCount} assigned products · {category.isActive ? 'Active' : 'Inactive'}</p>
                  </div>
                  <span className="rounded-full bg-[#F5EBDD] px-2.5 py-1 text-[10px] font-semibold text-[#70452C]">Bridal</span>
                </div>
                <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#806B5C]">{category.description}</p>
                <div className="mt-4 flex justify-end gap-2 border-t border-[#F1E8DE] pt-3">
                  <button type="button" onClick={() => editCategory(category)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8C5B2] px-3 py-1.5 text-xs font-semibold text-[#5A3E31]"><Pencil className="h-3.5 w-3.5" /> Edit</button>
                  <button type="button" onClick={() => void removeCategory(category)} className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50" aria-label={`Delete ${category.name}`}><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#D8C5B2] bg-white p-10 text-center text-sm text-[#806B5C]">
          {isStyleMode
            ? 'No jewellery styles yet. Add styles to manage the hero navigation and product filters.'
            : 'No Bridal categories yet. Add one to assign Bridal products.'}
        </p>
      )}
      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#21140F]/55 p-3 sm:p-6">
          <form onSubmit={saveCategory} className="max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#FFFCF8] p-5 shadow-2xl sm:p-7">
            <h2 className="mb-5 font-serif text-2xl font-semibold text-[#3B2117]">
              {form.id ? 'Edit' : 'Add'} Bridal {isStyleMode ? 'jewellery style' : 'category'}
            </h2>
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">
                  {isStyleMode ? 'Style name' : 'Category name'} *
                </span>
                <input required minLength={2} maxLength={80} className={bridalInputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Description *</span>
                <textarea required minLength={20} maxLength={500} rows={3} className={bridalInputClass} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
              </label>
              {!isStyleMode && (
                <div>
                  <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Category image *</span>
                  <BridalImageUpload
                    image={form.image}
                    folder="starry-jewellery/categories"
                    maxBytes={MAX_CATEGORY_IMAGE_BYTES}
                    onChange={(image) => setForm({ ...form, image })}
                    onRemove={() => setForm({ ...form, image: '', isActive: false })}
                    removeLabel="Remove and deactivate"
                  />
                </div>
              )}
              <label className="flex items-center gap-2 text-sm text-[#5A3E31]">
                <input type="checkbox" checked={form.isActive} onChange={(event) => setForm({ ...form, isActive: event.target.checked })} />
                Active
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-2 border-t border-[#EFE5DA] pt-4">
              <button type="button" onClick={() => setForm(null)} className="rounded-lg border border-[#D8C5B2] px-4 py-2.5 text-sm font-semibold text-[#5A3E31]">Cancel</button>
              <button
                type="submit"
                disabled={saving || (!isStyleMode && form.isActive && !form.image)}
                className={bridalButtonClass}
              >
                {saving ? 'Saving…' : `Save ${isStyleMode ? 'style' : 'category'}`}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

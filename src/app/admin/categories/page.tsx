'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Edit2,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import type { AdminCategory } from '@/types/admin';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { uploadAdminImage } from '@/lib/adminImageUpload';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function categoryHasImage(category: AdminCategory): boolean {
  return Boolean(category.image?.trim());
}

export default function AdminCategoriesPage() {
  const {
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    reorderCategory,
    notify,
    openConfirm,
  } = useAdmin();
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategory | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [audience, setAudience] = useState<'Women' | 'Men' | 'Youth' | 'Curated'>('Women');
  const [parentCategory, setParentCategory] = useState('');
  const [subcategoriesText, setSubcategoriesText] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [showOnHomepage, setShowOnHomepage] = useState(true);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const sortedCategories = useMemo(
    () =>
      [...categories].sort(
        (a, b) => (a.sortOrder ?? a.displayOrder) - (b.sortOrder ?? b.displayOrder)
      ),
    [categories]
  );
  const sharedImageCategoryIds = useMemo(() => {
    const categoriesByImage = new Map<string, Set<string>>();
    for (const category of categories) {
      const image = category.image?.trim() ?? '';
      if (!image) continue;
      const imageKey = extractCloudinaryPublicId(image) || image;
      const categoryIds = categoriesByImage.get(imageKey) ?? new Set<string>();
      categoryIds.add(category.id);
      categoriesByImage.set(imageKey, categoryIds);
    }
    return new Set(
      [...categoriesByImage.values()]
        .filter((categoryIds) => categoryIds.size > 1)
        .flatMap((categoryIds) => [...categoryIds])
    );
  }, [categories]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sortedCategories;
    return sortedCategories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.toLowerCase().includes(q))
    );
  }, [sortedCategories, search]);

  const openCreateModal = () => {
    setEditing(null);
    setFormError(null);
    setName('');
    setSlug('');
    setSlugEditedManually(false);
    setAudience('Women');
    setParentCategory('');
    setSubcategoriesText('');
    setDescription('');
    setImage('');
    setIsActive(true);
    setShowOnHomepage(true);
    setSeoTitle('');
    setSeoDescription('');
    setModalOpen(true);
  };

  const openEditModal = (cat: AdminCategory) => {
    setEditing(cat);
    setFormError(null);
    setName(cat.name);
    setSlug(cat.slug);
    setSlugEditedManually(false);
    setAudience(cat.audience ?? 'Women');
    setParentCategory(
      cat.parentId ??
        categories.find((category) => category.name === cat.parentCategory)?.id ??
        ''
    );
    setSubcategoriesText(cat.subcategories.join(', '));
    setDescription(cat.description);
    setImage(cat.image);
    setIsActive(cat.isActive);
    setShowOnHomepage(cat.showOnHomepage === true);
    setSeoTitle(cat.seoTitle ?? '');
    setSeoDescription(cat.seoDescription ?? '');
    setModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    setFormError(null);
    setIsUploadingImage(true);
    setUploadProgress(0);
    void uploadAdminImage(file, { onProgress: setUploadProgress })
      .then(({ url }) => {
        setImage(url);
        notify('Category image uploaded to Cloudinary.');
      })
      .catch((error: unknown) => {
        const message =
          error instanceof Error ? error.message : 'Failed to upload category image.';
        setFormError(message);
        notify(message, 'warning');
      })
      .finally(() => {
        setIsUploadingImage(false);
        setUploadProgress(0);
      });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Category name is required.');
      return;
    }
    if (description.trim().length < 3) {
      setFormError('Category description must be at least 3 characters.');
      return;
    }
    if (isActive && !image.trim()) {
      setFormError('Add an image before saving an active category.');
      return;
    }
    const subs = subcategoriesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: name.trim(),
      slug: slug.trim() || slugify(name),
      audience,
      parentId: parentCategory || null,
      parentCategory: categories.find((category) => category.id === parentCategory)?.name ?? null,
      subcategories: subs,
      description: description.trim(),
      image,
      isActive,
      showOnHomepage,
      sortOrder: editing?.sortOrder ?? editing?.displayOrder,
      seoTitle: seoTitle.trim(),
      seoDescription: seoDescription.trim(),
    };

    setIsSaving(true);
    try {
      if (editing) {
        await updateCategory(editing.id, payload);
      } else {
        await addCategory(payload);
      }
      setModalOpen(false);
    } catch (saveError) {
      setFormError(
        saveError instanceof Error
          ? saveError.message
          : 'Could not save category. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Categories"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Categories' }]}
        actions={
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Category</span>
          </button>
        }
      />

      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        {/* Search Bar */}
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories or subcategories..."
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-10 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
            />
          </div>
          <p className="text-xs text-[#7A5B4C] tabular-nums">
            Showing {filtered.length} of {categories.length} categories (ordered on storefront)
          </p>
        </div>

        {/* Category Image Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((cat, idx) => (
            <div
              key={cat.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE0D5] bg-[#FAF7F3] transition hover:border-[#D8B878] hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1DFD0]">
                {categoryHasImage(cat) ? (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${cat.name} has no image`}
                    className="flex h-full w-full items-center justify-center bg-[#EEE9E2] text-xs font-medium text-[#766F68]"
                  >
                    No image
                  </div>
                )}

                {/* Status Badge Top Left */}
                <button
                  type="button"
                  onClick={() => {
                    if (!cat.isActive && !categoryHasImage(cat)) {
                      notify('Add an image before activating this category.', 'warning');
                      return;
                    }
                    void updateCategory(cat.id, { isActive: !cat.isActive }).catch(
                      (error: unknown) =>
                        notify(
                          error instanceof Error ? error.message : 'Could not update category.',
                          'warning'
                        )
                    );
                  }}
                  title="Toggle category visibility on storefront"
                  className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold shadow cursor-pointer ${
                    cat.isActive
                      ? 'bg-[#E5F4EA] text-[#1E6B3A]'
                      : 'bg-[#FDE9E7] text-[#A83227]'
                  }`}
                >
                  {cat.isActive ? (
                    <>
                      <Eye className="h-2.5 w-2.5" /> Active
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-2.5 w-2.5" /> Hidden
                    </>
                  )}
                </button>

                {(!categoryHasImage(cat) || sharedImageCategoryIds.has(cat.id)) && (
                  <span className="absolute bottom-2 left-2 rounded-full bg-[#FFF1D6] px-2 py-1 text-[10px] font-bold text-[#805500] shadow">
                    {!categoryHasImage(cat) ? 'Missing image' : 'Shared image'}
                  </span>
                )}

                {/* Edit / Delete Top Right */}
                <div className="absolute right-2 top-2 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(cat)}
                    aria-label={`Edit ${cat.name}`}
                    className="rounded-lg bg-white/95 p-1.5 text-[#3B2117] shadow hover:bg-[#5A2E1B] hover:text-white cursor-pointer"
                  >
                    <Edit2 className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openConfirm({
                        title: 'Delete Category',
                        message: `Delete "${cat.name}"? Any inactive products assigned to it will also be deleted. Active products or child categories must be reassigned or removed first.`,
                        confirmLabel: 'Delete Category',
                        onConfirm: () => deleteCategory(cat.id),
                      })
                    }
                    aria-label={`Delete ${cat.name}`}
                    className="rounded-lg bg-white/95 p-1.5 text-[#B94A3E] shadow hover:bg-[#B94A3E] hover:text-white cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-3 text-center">
                <div>
                  <h2 className="text-xs font-bold text-[#3B2117] truncate">{cat.name}</h2>
                  {cat.parentCategory && (
                    <p className="mt-0.5 text-[10px] font-medium text-[#8C6D5E]">
                      Parent: {cat.parentCategory}
                    </p>
                  )}
                  <p className="mt-1 text-[11px] text-[#7A5B4C] tabular-nums">
                    {cat.productCount} products · {cat.childCategoryCount ?? cat.subcategories.length} subcategories
                  </p>
                  <label className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#7A5B4C]">
                    <input
                      type="checkbox"
                      checked={cat.showOnHomepage}
                      onChange={(event) =>
                        void updateCategory(cat.id, {
                          showOnHomepage: event.currentTarget.checked,
                        }).catch((error: unknown) =>
                          notify(
                            error instanceof Error
                              ? error.message
                              : 'Could not update homepage visibility.',
                            'warning'
                          )
                        )
                      }
                      className="h-3.5 w-3.5 accent-[#5A2E1B]"
                    />
                    Show on homepage
                  </label>
                </div>

                {/* Display Order Controls */}
                <div className="mt-3 flex items-center justify-between border-t border-[#EAE0D5] pt-2">
                  <label className="flex items-center gap-1 text-[10px] font-semibold text-[#8C6D5E]">
                    Order
                    <input
                      type="number"
                      min={1}
                      step={1}
                      defaultValue={cat.sortOrder ?? cat.displayOrder}
                      aria-label={`Sort order for ${cat.name}`}
                      onBlur={(event) => {
                        const input = event.currentTarget;
                        const nextOrder = Number(input.value);
                        const currentOrder = cat.sortOrder ?? cat.displayOrder;
                        if (
                          !Number.isInteger(nextOrder) ||
                          nextOrder < 1 ||
                          nextOrder === currentOrder
                        ) {
                          input.value = String(currentOrder);
                          if (nextOrder !== currentOrder) {
                            notify('Enter a positive whole number for category order.', 'warning');
                          }
                          return;
                        }
                        void updateCategory(cat.id, { sortOrder: nextOrder }).catch(
                          (error: unknown) => {
                            input.value = String(currentOrder);
                            notify(
                              error instanceof Error
                                ? error.message
                                : 'Could not update category order.',
                              'warning'
                            );
                          }
                        );
                      }}
                      className="w-14 rounded-md border border-[#E4D5C7] bg-white px-1 py-1 text-center text-[10px] tabular-nums text-[#3B2117]"
                    />
                  </label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        void reorderCategory(cat.id, 'up').catch((error: unknown) =>
                          notify(
                            error instanceof Error ? error.message : 'Could not reorder categories.',
                            'warning'
                          )
                        )
                      }
                      aria-label={`Move ${cat.name} up`}
                      className="rounded-md border border-[#E4D5C7] bg-white p-1 text-[#3B2117] disabled:opacity-35 hover:bg-[#5A2E1B] hover:text-white cursor-pointer"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === filtered.length - 1}
                      onClick={() =>
                        void reorderCategory(cat.id, 'down').catch((error: unknown) =>
                          notify(
                            error instanceof Error ? error.message : 'Could not reorder categories.',
                            'warning'
                          )
                        )
                      }
                      aria-label={`Move ${cat.name} down`}
                      className="rounded-md border border-[#E4D5C7] bg-white p-1 text-[#3B2117] disabled:opacity-35 hover:bg-[#5A2E1B] hover:text-white cursor-pointer"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Category Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F2E8DE] pb-3">
              <h2 className="text-base font-bold text-[#3B2117]">
                {editing ? `Edit ${editing.name}` : 'Add Category'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#7A5B4C] hover:bg-[#FAF4ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              {formError && (
                <div className="rounded-xl border border-[#B94A3E]/30 bg-[#B94A3E]/10 px-3.5 py-2.5 text-xs font-medium text-[#8C2E24]">
                  {formError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!slugEditedManually) setSlug(slugify(e.target.value));
                    }}
                    placeholder="Bridal Jewellery"
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => {
                      setSlug(e.target.value);
                      setSlugEditedManually(true);
                    }}
                    placeholder="bridal-jewellery"
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Audience
                </label>
                <select
                  value={audience}
                  onChange={(event) =>
                    setAudience(event.target.value as 'Women' | 'Men' | 'Youth' | 'Curated')
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                >
                  <option value="Women">Women</option>
                  <option value="Men">Men</option>
                  <option value="Youth">Youth</option>
                  <option value="Curated">Curated</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Parent Category (Optional)
                </label>
                <select
                  value={parentCategory}
                  onChange={(e) => setParentCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                >
                  <option value="">None (Top-level Category)</option>
                  {categories
                    .filter((c) => c.id !== editing?.id)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Subcategories (comma-separated)
                </label>
                <input
                  type="text"
                  value={subcategoriesText}
                  onChange={(e) => setSubcategoriesText(e.target.value)}
                  placeholder="Pearl Jhumkas, Chandbali, Minimal Studs"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  minLength={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Category overview..."
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>

              <label className="flex items-center justify-between rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                <span className="text-xs font-semibold text-[#3B2117]">
                  Display Category on Public Storefront
                </span>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-[#5A2E1B]"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                <span className="text-xs font-semibold text-[#3B2117]">
                  Show Category on Homepage
                </span>
                <input
                  type="checkbox"
                  checked={showOnHomepage}
                  onChange={(e) => setShowOnHomepage(e.target.checked)}
                  className="h-4 w-4 accent-[#5A2E1B]"
                />
              </label>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    maxLength={180}
                    value={seoTitle}
                    onChange={(event) => setSeoTitle(event.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    SEO Description
                  </label>
                  <textarea
                    rows={2}
                    maxLength={320}
                    value={seoDescription}
                    onChange={(event) => setSeoDescription(event.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#3B2117]">Category Image</label>
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B878] bg-[#FAF4ED] px-3 py-1 text-[11px] font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] cursor-pointer">
                    <UploadCloud className="h-3.5 w-3.5" />
                    <span>{isUploadingImage ? `Uploading ${uploadProgress}%` : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleImageUpload}
                      disabled={isUploadingImage || isSaving}
                      className="sr-only"
                    />
                  </label>
                </div>
                <div className="flex flex-wrap gap-2">
                  <div className="h-12 w-12 overflow-hidden rounded-xl border-2 border-[#5A2E1B] bg-[#EEE9E2]">
                    {image.trim() ? (
                      <img
                        src={image}
                        alt="Selected preview"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-[8px] text-[#766F68]">
                        No image
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#E4D5C7] px-4 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploadingImage}
                  className="rounded-xl bg-[#5A2E1B] px-5 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] disabled:cursor-wait disabled:opacity-70"
                >
                  {isSaving
                    ? 'Saving…'
                    : editing
                    ? 'Save Changes'
                    : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

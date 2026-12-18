'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import {
  deleteAdminCategoryImage,
  MAX_CATEGORY_IMAGE_BYTES,
  uploadAdminImage,
} from '@/lib/adminImageUpload';
import { getCloudinaryImageUrl, extractCloudinaryPublicId } from '@/lib/cloudinaryImage';
import { getCategoryDescendantIds } from '@/lib/categoryTree';
import { slugify } from '@/lib/validators';
import { CATEGORY_AUDIENCES, type CategoryAudience } from '@/types/category';

function categoryFormSnapshot(values: unknown[]): string {
  return JSON.stringify(values);
}

function categoryHasImage(category: AdminCategory): boolean {
  return Boolean(category.image?.trim());
}

export default function AdminCategoriesPage() {
  const {
    authReady,
    categories,
    categoriesLoading,
    categoriesError,
    refreshCategories,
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
  const [togglePendingIds, setTogglePendingIds] = useState<Set<string>>(new Set());
  const [orderDrafts, setOrderDrafts] = useState<Record<string, string>>({});

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [audience, setAudience] = useState<CategoryAudience>('Women');
  const [parentCategory, setParentCategory] = useState('');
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
  const modalRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const formInitialSnapshotRef = useRef('');
  const uploadSessionRef = useRef(0);
  const uploadControllerRef = useRef<AbortController | null>(null);
  const pendingUploadedImageRef = useRef<{ publicId: string; url: string } | null>(null);
  const handleCloseModalRef = useRef<() => void>(() => {});

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );
  const sharedImageCategoryIds = useMemo(() => {
    const categoriesByImage = new Map<string, Set<string>>();
    for (const category of categories) {
      const categoryImage = category.image?.trim() ?? '';
      if (!categoryImage) continue;
      const imageKey = extractCloudinaryPublicId(categoryImage) || categoryImage;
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

  const currentFormSnapshot = categoryFormSnapshot([
    name,
    slug,
    audience,
    parentCategory,
    description,
    image,
    isActive,
    showOnHomepage,
    seoTitle,
    seoDescription,
  ]);
  const hasUnsavedChanges =
    modalOpen && currentFormSnapshot !== formInitialSnapshotRef.current;
  const editingDescendantIds = useMemo(
    () => (editing ? getCategoryDescendantIds(categories, editing.id) : new Set<string>()),
    [categories, editing]
  );
  const parentCandidates = categories.filter(
    (category) =>
      category.id !== editing?.id && !editingDescendantIds.has(category.id)
  );

  const cleanupPendingUpload = useCallback(() => {
    uploadSessionRef.current += 1;
    uploadControllerRef.current?.abort();
    uploadControllerRef.current = null;
    const pending = pendingUploadedImageRef.current;
    pendingUploadedImageRef.current = null;
    if (pending) {
      void deleteAdminCategoryImage(pending.publicId).catch((error: unknown) =>
        notify(
          error instanceof Error ? error.message : 'Could not remove the unused category image.',
          'warning'
        )
      );
    }
  }, [notify]);

  const handleCloseModal = () => {
    if (hasUnsavedChanges && !window.confirm('Discard unsaved category changes?')) return;
    cleanupPendingUpload();
    setModalOpen(false);
  };
  handleCloseModalRef.current = handleCloseModal;

  useEffect(() => {
    if (!modalOpen) {
      returnFocusRef.current?.focus();
      return;
    }

    const dialog = modalRef.current;
    if (!dialog) return;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusableElements = () =>
      Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
    focusableElements()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCloseModalRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const elements = focusableElements();
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const openCreateModal = () => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    cleanupPendingUpload();
    setEditing(null);
    setFormError(null);
    setName('');
    setSlug('');
    setSlugEditedManually(false);
    setAudience('Women');
    setParentCategory('');
    setDescription('');
    setImage('');
    setIsActive(true);
    setShowOnHomepage(true);
    setSeoTitle('');
    setSeoDescription('');
    formInitialSnapshotRef.current = categoryFormSnapshot([
      '', '', 'Women', '', '', '', true, true, '', '',
    ]);
    setModalOpen(true);
  };

  const openEditModal = (cat: AdminCategory) => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    cleanupPendingUpload();
    setEditing(cat);
    setFormError(null);
    setName(cat.name);
    setSlug(cat.slug);
    setSlugEditedManually(true);
    setAudience(cat.audience ?? 'Women');
    setParentCategory(
      cat.parentId ??
        categories.find((category) => category.name === cat.parentCategory)?.id ??
        ''
    );
    setDescription(cat.description);
    setImage(cat.image);
    setIsActive(cat.isActive);
    setShowOnHomepage(cat.showOnHomepage === true);
    setSeoTitle(cat.seoTitle ?? '');
    setSeoDescription(cat.seoDescription ?? '');
    formInitialSnapshotRef.current = categoryFormSnapshot([
      cat.name,
      cat.slug,
      cat.audience ?? 'Women',
      cat.parentId ??
        categories.find((category) => category.name === cat.parentCategory)?.id ??
        '',
      cat.description,
      cat.image,
      cat.isActive,
      cat.showOnHomepage === true,
      cat.seoTitle ?? '',
      cat.seoDescription ?? '',
    ]);
    setModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    if (file.size === 0 || file.size > MAX_CATEGORY_IMAGE_BYTES) {
      setFormError('Category image must be a non-empty image of 5 MB or smaller.');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
      setFormError('Use a JPEG, PNG, WebP, or AVIF category image.');
      return;
    }
    uploadControllerRef.current?.abort();
    const controller = new AbortController();
    uploadControllerRef.current = controller;
    const session = ++uploadSessionRef.current;
    setFormError(null);
    setIsUploadingImage(true);
    setUploadProgress(0);
    void uploadAdminImage(file, {
      folder: 'starry-jewellery/categories',
      maxBytes: MAX_CATEGORY_IMAGE_BYTES,
      signal: controller.signal,
      onProgress: setUploadProgress,
    })
      .then(async ({ url, publicId }) => {
        if (session !== uploadSessionRef.current) {
          await deleteAdminCategoryImage(publicId);
          return;
        }
        const previousPending = pendingUploadedImageRef.current;
        if (previousPending && previousPending.publicId !== publicId) {
          await deleteAdminCategoryImage(previousPending.publicId);
        }
        pendingUploadedImageRef.current = { publicId, url };
        setImage(url);
        notify('Category image uploaded to Cloudinary.');
      })
      .catch((error: unknown) => {
        if (session !== uploadSessionRef.current) return;
        const message =
          error instanceof Error ? error.message : 'Failed to upload category image.';
        setFormError(message);
        notify(message, 'warning');
      })
      .finally(() => {
        if (session === uploadSessionRef.current) {
          setIsUploadingImage(false);
          setUploadProgress(0);
          uploadControllerRef.current = null;
        }
      });
  };

  const saveCategoryOrder = async (category: AdminCategory, rawOrder: string) => {
    const nextOrder = Number(rawOrder);
    if (!Number.isInteger(nextOrder) || nextOrder < 1) {
      setOrderDrafts((previous) => ({ ...previous, [category.id]: String(category.sortOrder) }));
      notify('Enter a positive whole number for category order.', 'warning');
      return;
    }
    if (nextOrder === category.sortOrder) return;
    try {
      await updateCategory(category.id, { sortOrder: nextOrder });
      setOrderDrafts((previous) => {
        const next = { ...previous };
        delete next[category.id];
        return next;
      });
    } catch (error) {
      setOrderDrafts((previous) => ({ ...previous, [category.id]: String(category.sortOrder) }));
      notify(error instanceof Error ? error.message : 'Could not update category order.', 'warning');
    }
  };

  const toggleCategoryActive = async (category: AdminCategory) => {
    if (togglePendingIds.has(category.id)) return;
    const nextActive = !category.isActive;
    if (nextActive && !categoryHasImage(category)) {
      notify('Add an image before activating this category.', 'warning');
      return;
    }
    if (
      !nextActive &&
      (category.activeProductCount ?? 0) > 0 &&
      !window.confirm(
        `${category.activeProductCount} products storefront par nazar nahi aayenge`
      )
    ) {
      return;
    }
    setTogglePendingIds((previous) => new Set(previous).add(category.id));
    try {
      await updateCategory(category.id, {
        isActive: nextActive,
        ...(!nextActive ? { showOnHomepage: false } : {}),
      });
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not update category.', 'warning');
    } finally {
      setTogglePendingIds((previous) => {
        const next = new Set(previous);
        next.delete(category.id);
        return next;
      });
    }
  };

  const toggleHomepageVisibility = async (category: AdminCategory, show: boolean) => {
    if (!category.isActive || togglePendingIds.has(category.id)) return;
    setTogglePendingIds((previous) => new Set(previous).add(category.id));
    try {
      await updateCategory(category.id, { showOnHomepage: show });
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not update homepage visibility.',
        'warning'
      );
    } finally {
      setTogglePendingIds((previous) => {
        const next = new Set(previous);
        next.delete(category.id);
        return next;
      });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Category name is required.');
      return;
    }
    if (description.trim().length < 20 || description.trim().length > 500) {
      setFormError('Category description must be between 20 and 500 characters.');
      return;
    }
    const finalSlug = slugify(slug);
    if (!finalSlug) {
      setFormError('Category slug must contain letters or numbers.');
      return;
    }
    const duplicate = categories.find(
      (category) =>
        category.id !== editing?.id &&
        (category.name.trim().toLowerCase() === name.trim().toLowerCase() ||
          category.slug.trim().toLowerCase() === finalSlug.toLowerCase())
    );
    if (duplicate) {
      setFormError(
        duplicate.name.trim().toLowerCase() === name.trim().toLowerCase()
          ? 'A category with this name already exists.'
          : 'A category with this slug already exists.'
      );
      return;
    }
    if (isActive && !image.trim()) {
      setFormError('Add an image before saving an active category.');
      return;
    }
    const payload = {
      name: name.trim(),
      slug: finalSlug,
      audience,
      parentId: parentCategory || null,
      description: description.trim(),
      image,
      isActive,
      showOnHomepage: isActive && showOnHomepage,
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
      pendingUploadedImageRef.current = null;
      uploadControllerRef.current = null;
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
              id="category-search"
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
          {categoriesLoading || !authReady ? (
            <p className="col-span-full py-12 text-center text-sm text-[#7A5B4C]" role="status">
              Loading categories…
            </p>
          ) : categoriesError ? (
            <div className="col-span-full rounded-xl border border-[#B94A3E]/30 bg-[#B94A3E]/10 p-4 text-center">
              <p className="text-sm text-[#8C2E24]" role="alert">{categoriesError}</p>
              <button
                type="button"
                onClick={() => void refreshCategories().catch(() => undefined)}
                className="mt-3 rounded-lg bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-white"
              >
                Retry
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="col-span-full py-12 text-center">
              <p className="text-sm font-semibold text-[#3B2117]">No categories found</p>
              {categories.length === 0 && (
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="mt-3 rounded-lg bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-white"
                >
                  Add your first category
                </button>
              )}
            </div>
          ) : filtered.map((cat) => {
            const globalIndex = sortedCategories.findIndex((category) => category.id === cat.id);
            return (
            <div
              key={cat.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE0D5] bg-[#FAF7F3] transition hover:border-[#D8B878] hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1DFD0]">
                {categoryHasImage(cat) ? (
                  <img
                    src={getCloudinaryImageUrl(cat.image)}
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
                  onClick={() => void toggleCategoryActive(cat)}
                  title="Toggle category visibility on storefront"
                  aria-pressed={cat.isActive}
                  disabled={togglePendingIds.has(cat.id)}
                  className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold shadow cursor-pointer disabled:cursor-wait disabled:opacity-60 ${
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
                  <span className="absolute bottom-2 left-2 rounded-full bg-[#FFF1D6] px-2 py-1 text-xs font-bold text-[#805500] shadow">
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
                        message: `Delete "${cat.name}"? Products or child categories must be moved to another category first.`,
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
                    <p className="mt-0.5 text-xs font-medium text-[#8C6D5E]">
                      Parent: {cat.parentCategory}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-[#7A5B4C] tabular-nums">
                    {cat.productCount} products · {cat.childCategoryCount ?? cat.subcategories.length} subcategories
                  </p>
                  <label
                    htmlFor={`category-homepage-${cat.id}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5B4C]"
                  >
                    <input
                      id={`category-homepage-${cat.id}`}
                      type="checkbox"
                      checked={cat.showOnHomepage}
                      disabled={!cat.isActive || togglePendingIds.has(cat.id)}
                      onChange={(event) =>
                        void toggleHomepageVisibility(cat, event.currentTarget.checked)
                      }
                      className="h-3.5 w-3.5 accent-[#5A2E1B]"
                    />
                    Show on homepage
                  </label>
                </div>

                {/* Display Order Controls */}
                <div className="mt-3 flex items-center justify-between border-t border-[#EAE0D5] pt-2">
                  <label htmlFor={`category-order-${cat.id}`} className="flex items-center gap-1 text-xs font-semibold text-[#8C6D5E]">
                    Order
                    <input
                      key={`${cat.id}-${cat.sortOrder}`}
                      id={`category-order-${cat.id}`}
                      type="number"
                      min={1}
                      step={1}
                      value={orderDrafts[cat.id] ?? String(cat.sortOrder)}
                      aria-label={`Sort order for ${cat.name}`}
                      onChange={(event) =>
                        setOrderDrafts((previous) => ({
                          ...previous,
                          [cat.id]: event.currentTarget.value,
                        }))
                      }
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          event.preventDefault();
                          event.currentTarget.blur();
                        }
                      }}
                      onBlur={(event) => {
                        void saveCategoryOrder(cat, event.currentTarget.value);
                      }}
                      className="w-14 rounded-md border border-[#E4D5C7] bg-white px-1 py-1 text-center text-xs tabular-nums text-[#3B2117]"
                    />
                  </label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={globalIndex === 0}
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
                      disabled={globalIndex === sortedCategories.length - 1}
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
            );
          })}
        </div>
      </div>

      {/* Add / Edit Category Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) handleCloseModal();
          }}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-modal-title"
            tabIndex={-1}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F2E8DE] pb-3">
              <h2 id="category-modal-title" className="text-base font-bold text-[#3B2117]">
                {editing ? `Edit ${editing.name}` : 'Add Category'}
              </h2>
              <button
                type="button"
                onClick={handleCloseModal}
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
                  <label htmlFor="category-name" className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Category Name *
                  </label>
                  <input
                    id="category-name"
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
                  <label htmlFor="category-slug" className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Slug *
                  </label>
                  <input
                    id="category-slug"
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => {
                      setSlug(slugify(e.target.value));
                      setSlugEditedManually(true);
                    }}
                    onBlur={() => setSlug(slugify(slug))}
                    placeholder="bridal-jewellery"
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                  {editing && slugify(slug) !== editing.slug && (
                    <p className="mt-1 text-xs text-[#A83227]" role="status">
                      Changing this slug will break old links.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="category-audience" className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Audience
                </label>
                <select
                  id="category-audience"
                  value={audience}
                  onChange={(event) => setAudience(event.target.value as CategoryAudience)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                >
                  {CATEGORY_AUDIENCES.map((categoryAudience) => (
                    <option key={categoryAudience} value={categoryAudience}>
                      {categoryAudience}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="category-parent" className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Parent Category (Optional)
                </label>
                <select
                  id="category-parent"
                  value={parentCategory}
                  onChange={(e) => setParentCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                >
                  <option value="">None (Top-level Category)</option>
                  {parentCandidates
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label htmlFor="category-description" className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Description
                </label>
                <textarea
                  id="category-description"
                  rows={3}
                  required
                  minLength={20}
                  maxLength={500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Category overview..."
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>

              <label htmlFor="category-active" className="flex items-center justify-between rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                <span className="text-xs font-semibold text-[#3B2117]">
                  Display Category on Public Storefront
                </span>
                <input
                  id="category-active"
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-[#5A2E1B]"
                />
              </label>

              <label htmlFor="category-homepage-toggle" className="flex items-center justify-between rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                <span className="text-xs font-semibold text-[#3B2117]">
                  Show Category on Homepage
                </span>
                <input
                  id="category-homepage-toggle"
                  type="checkbox"
                  checked={showOnHomepage}
                  disabled={!isActive}
                  onChange={(e) => setShowOnHomepage(isActive && e.target.checked)}
                  className="h-4 w-4 accent-[#5A2E1B]"
                />
              </label>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label htmlFor="category-seo-title" className="block text-xs font-semibold text-[#3B2117] mb-1">
                    SEO Title
                  </label>
                  <input
                    id="category-seo-title"
                    type="text"
                    maxLength={180}
                    value={seoTitle}
                    onChange={(event) => setSeoTitle(event.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="category-seo-description" className="block text-xs font-semibold text-[#3B2117] mb-1">
                    SEO Description
                  </label>
                  <textarea
                    id="category-seo-description"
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
                  <label htmlFor="category-image-upload" className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B878] bg-[#FAF4ED] px-3 py-1 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] cursor-pointer">
                    <UploadCloud className="h-3.5 w-3.5" />
                    <span>{isUploadingImage ? `Uploading ${uploadProgress}%` : 'Upload Photo'}</span>
                    <input
                      id="category-image-upload"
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
                        src={getCloudinaryImageUrl(image)}
                        alt="Selected preview"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-xs text-[#766F68]">
                        No image
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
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

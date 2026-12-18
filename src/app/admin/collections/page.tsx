'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit2,
  Eye,
  EyeOff,
  Layers,
  PackageCheck,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { ADMIN_IMAGES, formatAdminPkr } from '@/data/adminMockData';
import type { AdminCollection } from '@/types/admin';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { uploadAdminImage } from '@/lib/adminImageUpload';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';

const IMAGE_CHOICES = Object.entries(ADMIN_IMAGES).map(([label, src]) => ({
  label,
  src,
}));

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function AdminCollectionsPage() {
  const {
    collections,
    products,
    updateProduct,
    addCollection,
    updateCollection,
    deleteCollection,
    reorderCollection,
    notify,
    openConfirm,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCollection | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string>(ADMIN_IMAGES.bridalHero);
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [savingCollection, setSavingCollection] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [featuredOnHome, setFeaturedOnHome] = useState(true);
  const [isBridalCollection, setIsBridalCollection] = useState(false);
  const [isWeddingOccasion, setIsWeddingOccasion] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  // Separate quick "Manage Products" checklist modal
  const [productsModalCol, setProductsModalCol] = useState<AdminCollection | null>(null);
  const [productModalSearch, setProductModalSearch] = useState('');

  const sortedCollections = useMemo(
    () => [...collections].sort((a, b) => a.displayOrder - b.displayOrder),
    [collections]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sortedCollections;
    return sortedCollections.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q)
    );
  }, [sortedCollections, search]);

  const openCreateModal = () => {
    setEditing(null);
    setName('');
    setSlug('');
    setSubtitle('');
    setDescription('');
    setImage(ADMIN_IMAGES.bridalHero);
    setCloudinaryPublicId(extractCloudinaryPublicId(ADMIN_IMAGES.bridalHero));
    setIsActive(true);
    setFeaturedOnHome(true);
    setIsBridalCollection(false);
    setIsWeddingOccasion(false);
    setSelectedProductIds([]);
    setModalOpen(true);
  };

  const openEditModal = (col: AdminCollection) => {
    setEditing(col);
    setName(col.name);
    setSlug(col.slug);
    setSubtitle(col.subtitle);
    setDescription(col.description);
    setImage(col.image);
    setCloudinaryPublicId(col.cloudinaryPublicId ?? extractCloudinaryPublicId(col.image));
    setIsActive(col.isActive);
    setFeaturedOnHome(col.featuredOnHome);
    setIsBridalCollection(col.isBridalCollection ?? false);
    setIsWeddingOccasion(col.isWeddingOccasion ?? false);
    setSelectedProductIds(col.productIds);
    setModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingImage(true);
    setUploadProgress(0);
    void uploadAdminImage(file, { onProgress: setUploadProgress })
      .then(({ url, publicId }) => {
        setImage(url);
        setCloudinaryPublicId(publicId);
        notify('Collection cover uploaded to Cloudinary. Save the collection to publish.');
      })
      .catch((error: unknown) =>
        notify(
          error instanceof Error ? error.message : 'Could not upload collection cover.',
          'warning'
        )
      )
      .finally(() => {
        setUploadingImage(false);
        setUploadProgress(0);
      });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (uploadingImage || savingCollection) return;

    const payload = {
      name: name.trim(),
      slug: slug.trim() || slugify(name),
      subtitle: subtitle.trim() || 'Curated luxury edit',
      description: description.trim(),
      image,
      cloudinaryPublicId,
      productIds: selectedProductIds,
      isActive,
      featuredOnHome,
      isBridalCollection,
      isWeddingOccasion,
    };

    setSavingCollection(true);
    try {
      if (editing) {
        await updateCollection(editing.id, payload);
      } else {
        await addCollection(payload);
      }
      setModalOpen(false);
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not save the collection.',
        'warning'
      );
    } finally {
      setSavingCollection(false);
    }
  };

  const toggleProductInCollection = async (col: AdminCollection, productId: string) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    const directAssignments = product.collectionSlugs ?? [product.collectionSlug ?? ''];
    const assignedDirectly = directAssignments.includes(col.slug);
    const assignedAsEvent = product.weddingEvents?.includes(col.slug) === true;
    const assignedByIds = col.productIds.includes(productId);

    try {
      if (assignedDirectly || assignedAsEvent) {
        const nextAssignments = directAssignments.filter((slug) => slug !== col.slug);
        const nextPrimary =
          product.collectionSlug === col.slug
            ? nextAssignments[0] ?? 'everyday-fine-gold'
            : product.collectionSlug;
        await updateProduct(productId, {
          collectionSlug: nextPrimary,
          collectionSlugs: nextAssignments,
          weddingEvents: (product.weddingEvents ?? []).filter((slug) => slug !== col.slug),
        });
      } else if (assignedByIds) {
        const nextIds = col.productIds.filter((id) => id !== productId);
        await updateCollection(col.id, { productIds: nextIds });
        setProductsModalCol((prev) => (prev ? { ...prev, productIds: nextIds } : prev));
      } else {
        if (col.isWeddingOccasion) {
          await updateProduct(productId, {
            weddingEvents: [...new Set([...(product.weddingEvents ?? []), col.slug])],
          });
        } else {
          await updateProduct(productId, {
            collectionSlug: product.collectionSlug,
            collectionSlugs: [...new Set([...directAssignments, col.slug])],
          });
        }
      }
    } catch (error: unknown) {
      notify(
        error instanceof Error ? error.message : 'Could not update collection product assignment.',
        'warning'
      );
    }
  };

  const liveProductsModalCol = useMemo(
    () =>
      productsModalCol
        ? collections.find((c) => c.id === productsModalCol.id) ?? productsModalCol
        : null,
    [collections, productsModalCol]
  );

  const filteredModalProducts = useMemo(() => {
    const q = productModalSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, productModalSearch]);

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Collections"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Collections' }]}
        actions={
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create Collection</span>
          </button>
        }
      />

      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search collections..."
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-10 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
            />
          </div>
          <p className="text-xs text-[#7A5B4C] tabular-nums">
            {filtered.length} curated storefront collections
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((col, idx) => {
            const assignedProducts = products.filter(
              (p) =>
                col.productIds.includes(p.id) ||
                p.collectionSlug === col.slug ||
                p.collectionSlugs?.includes(col.slug)
            );
            return (
              <div
                key={col.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE0D5] bg-[#FAF7F3] transition hover:border-[#D8B878] hover:shadow-md"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F1DFD0]">
                  <img
                    src={col.image}
                    alt={col.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          void updateCollection(col.id, { isActive: !col.isActive }).catch(
                            (error: unknown) =>
                              notify(
                                error instanceof Error ? error.message : 'Could not update collection.',
                                'warning'
                              )
                          )
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-xs cursor-pointer ${
                          col.isActive
                            ? 'bg-[#E5F4EA] text-[#1E6B3A]'
                            : 'bg-[#FDE9E7] text-[#A83227]'
                        }`}
                      >
                        {col.isActive ? (
                          <>
                            <Eye className="h-3 w-3" /> Visible
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3" /> Hidden
                          </>
                        )}
                      </button>
                      {col.featuredOnHome && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#3B2117]/85 px-2.5 py-1 text-[10px] font-semibold text-[#F8E2BF]">
                          <Sparkles className="h-2.5 w-2.5" />
                          Home
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => reorderCollection(col.id, 'up')}
                        aria-label={`Move ${col.name} up`}
                        className="rounded-lg bg-white/95 p-1.5 text-[#3B2117] shadow disabled:opacity-35 hover:bg-[#5A2E1B] hover:text-white cursor-pointer"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === filtered.length - 1}
                        onClick={() => reorderCollection(col.id, 'down')}
                        aria-label={`Move ${col.name} down`}
                        className="rounded-lg bg-white/95 p-1.5 text-[#3B2117] shadow disabled:opacity-35 hover:bg-[#5A2E1B] hover:text-white cursor-pointer"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-bold text-[#3B2117]">{col.name}</h2>
                      <span className="text-[11px] font-semibold text-[#8C6D5E] tabular-nums">
                        #{col.displayOrder}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-[#7A5B4C] mt-0.5">
                      /{col.slug} • {col.subtitle}
                    </p>
                    <p className="mt-2 text-xs text-[#5A3E31] line-clamp-2">{col.description}</p>
                  </div>

                  {/* Product Thumbnails Preview */}
                  <div className="flex items-center justify-between border-t border-[#EAE0D5] pt-3">
                    <div className="flex items-center gap-1.5">
                      {assignedProducts.slice(0, 4).map((p) => (
                        <img
                          key={p.id}
                          src={p.images[0]}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="h-7 w-7 rounded-lg object-cover border border-[#EAE0D5]"
                        />
                      ))}
                      <span className="text-[11px] font-semibold text-[#5A2E1B] tabular-nums ml-1">
                        {assignedProducts.length} products
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProductModalSearch('');
                        setProductsModalCol(col);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#5A2E1B] px-3 py-2 text-[11px] font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
                    >
                      <PackageCheck className="h-3.5 w-3.5" />
                      <span>Select Products</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(col)}
                      aria-label={`Edit ${col.name}`}
                      className="rounded-xl border border-[#E4D5C7] bg-white p-2 text-[#5A3E31] hover:border-[#5A2E1B] hover:bg-[#FAF4ED] cursor-pointer"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openConfirm({
                          title: 'Delete Collection',
                          message: `Delete "${col.name}" collection? Assigned products remain in your catalog.`,
                          confirmLabel: 'Delete Collection',
                          onConfirm: () =>
                            void deleteCollection(col.id).catch((error: unknown) =>
                              notify(
                                error instanceof Error ? error.message : 'Could not delete collection.',
                                'warning'
                              )
                            ),
                        })
                      }
                      aria-label={`Delete ${col.name}`}
                      className="rounded-xl border border-[#E4D5C7] bg-white p-2 text-[#B94A3E] hover:border-[#B94A3E] hover:bg-[#FDE9E7] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create / Edit Collection Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F2E8DE] pb-3">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#5A2E1B]" />
                <h2 className="text-base font-bold text-[#3B2117]">
                  {editing ? `Edit ${editing.name}` : 'Create Collection'}
                </h2>
              </div>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    Collection Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!editing) setSlug(slugify(e.target.value));
                    }}
                    placeholder="Bridal Collection"
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="bridal-atelier"
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Subtitle / Tagline
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Mehndi, Baraat & Walima Showstoppers"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the story and styling of this collection..."
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Visibility toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                  <span className="text-xs font-semibold text-[#3B2117]">
                    Active on Storefront
                  </span>
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="h-4 w-4 accent-[#5A2E1B]"
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                  <span className="text-xs font-semibold text-[#3B2117]">
                    Feature on Homepage
                  </span>
                  <input
                    type="checkbox"
                    checked={featuredOnHome}
                    onChange={(e) => setFeaturedOnHome(e.target.checked)}
                    className="h-4 w-4 accent-[#5A2E1B]"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                  <span className="text-xs font-semibold text-[#3B2117]">Bridal collection</span>
                  <input
                    type="checkbox"
                    checked={isBridalCollection}
                    onChange={(e) => setIsBridalCollection(e.target.checked)}
                    className="h-4 w-4 accent-[#5A2E1B]"
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-3.5 py-2.5 cursor-pointer">
                  <span className="text-xs font-semibold text-[#3B2117]">Wedding event</span>
                  <input
                    type="checkbox"
                    checked={isWeddingOccasion}
                    onChange={(e) => setIsWeddingOccasion(e.target.checked)}
                    className="h-4 w-4 accent-[#5A2E1B]"
                  />
                </label>
              </div>

              {/* Image Upload & Presets */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#3B2117]">
                    Collection Cover Image
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B878] bg-[#FAF4ED] px-3 py-1 text-[11px] font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] cursor-pointer">
                    <UploadCloud className="h-3.5 w-3.5" />
                    <span>{uploadingImage ? `Uploading ${uploadProgress}%` : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={uploadingImage || savingCollection}
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="h-12 w-16 overflow-hidden rounded-xl border-2 border-[#5A2E1B]">
                    <img
                      src={image}
                      alt="Selected cover"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {IMAGE_CHOICES.slice(0, 7).map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setImage(item.src);
                        setCloudinaryPublicId(extractCloudinaryPublicId(item.src));
                      }}
                      className={`h-12 w-12 overflow-hidden rounded-xl border-2 cursor-pointer ${
                        image === item.src
                          ? 'border-[#5A2E1B] ring-2 ring-[#D8B878]'
                          : 'border-[#EAE0D5] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Assign Products inline */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#3B2117]">
                    Assign Products ({selectedProductIds.length} selected)
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto rounded-xl border border-[#EAE0D5] bg-[#FAF7F3] p-2.5">
                  {products.map((prod) => {
                    const checked = selectedProductIds.includes(prod.id);
                    return (
                      <label
                        key={prod.id}
                        className={`flex items-center gap-2 rounded-lg border p-2 text-xs cursor-pointer transition ${
                          checked
                            ? 'border-[#5A2E1B] bg-white'
                            : 'border-[#EFE5DA] bg-white/60 hover:bg-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSelectedProductIds((prev) =>
                              checked
                                ? prev.filter((id) => id !== prod.id)
                                : [...prev, prod.id]
                            )
                          }
                          className="h-3.5 w-3.5 accent-[#5A2E1B]"
                        />
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          referrerPolicy="no-referrer"
                          className="h-8 w-8 rounded-md object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-[#3B2117]">{prod.name}</p>
                          <p className="text-[10px] text-[#7A5B4C] tabular-nums">
                            {formatAdminPkr(prod.salePrice ?? prod.price)}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={savingCollection || uploadingImage}
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#E4D5C7] px-4 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCollection || uploadingImage}
                  className="rounded-xl bg-[#5A2E1B] px-5 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214]"
                >
                  {savingCollection ? 'Saving…' : editing ? 'Save Collection' : 'Create Collection'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Collection Products Checklist Modal */}
      {liveProductsModalCol && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl max-h-[88vh] flex flex-col rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F2E8DE] pb-3">
              <div>
                <h2 className="text-base font-bold text-[#3B2117]">
                  Products in “{liveProductsModalCol.name}”
                </h2>
                <p className="text-[11px] text-[#7A5B4C] tabular-nums">
                  {liveProductsModalCol.productIds.length} selected • Changes sync immediately to
                  storefront
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProductsModalCol(null)}
                aria-label="Close products checklist"
                className="rounded-lg p-1.5 text-[#7A5B4C] hover:bg-[#FAF4ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative my-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
              <input
                type="search"
                value={productModalSearch}
                onChange={(e) => setProductModalSearch(e.target.value)}
                placeholder="Search products by name, SKU, or category..."
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-9 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredModalProducts.map((prod) => {
                const selected =
                  liveProductsModalCol.productIds.includes(prod.id) ||
                  prod.collectionSlug === liveProductsModalCol.slug ||
                  prod.collectionSlugs?.includes(liveProductsModalCol.slug) === true;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => toggleProductInCollection(liveProductsModalCol, prod.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                      selected
                        ? 'border-[#5A2E1B] bg-[#FAF4ED]'
                        : 'border-[#EFE5DA] bg-white hover:bg-[#FAF7F3]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 rounded-lg object-cover border border-[#EAE0D5]"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#3B2117]">{prod.name}</p>
                        <p className="text-[11px] text-[#7A5B4C] tabular-nums">
                          {prod.sku} • {prod.category} •{' '}
                          {formatAdminPkr(prod.salePrice ?? prod.price)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        selected
                          ? 'border-[#5A2E1B] bg-[#5A2E1B] text-white'
                          : 'border-[#D7C4B2] bg-white'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex justify-end border-t border-[#F2E8DE] pt-3">
              <button
                type="button"
                onClick={() => setProductsModalCol(null)}
                className="rounded-xl bg-[#5A2E1B] px-5 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

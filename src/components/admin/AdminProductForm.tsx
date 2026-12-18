'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, Plus, Trash2, UploadCloud, X } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { ADMIN_IMAGES } from '@/data/adminMockData';
import { JEWELLERY_TYPE_OPTIONS } from '@/data/jewelleryTypes';
import { isProductImageCandidateUrl } from '@/lib/validators';
import { deleteAdminImage, uploadAdminImage } from '@/lib/adminImageUpload';
import { compressProductImage } from '@/lib/productImageCompression';
import { MAX_PRODUCT_IMAGE_COUNT, MAX_PRODUCT_UPLOAD_BYTES } from '@/lib/productImageRules';
import type { AdminProduct, AdminProductStatus, AdminProductVariation } from '@/types/admin';
import { AdminPageHeader } from './AdminUi';

interface AdminProductFormProps {
  existingProduct?: AdminProduct;
}

const PRESET_GALLERY = Object.entries(ADMIN_IMAGES).map(([key, src]) => ({
  key,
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

function dateInputValue(value?: Date | string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AdminProductForm({ existingProduct }: AdminProductFormProps) {
  const router = useRouter();
  const { categories, collections, addProduct, updateProduct, notify } = useAdmin();
  const isEditing = Boolean(existingProduct);
  const [gender, setGender] = useState<'Women' | 'Men' | 'Unisex' | 'Girls'>(
    existingProduct?.gender === 'Men' ||
      existingProduct?.gender === 'Unisex' ||
      existingProduct?.gender === 'Girls'
      ? existingProduct.gender
      : 'Women'
  );
  const productCategories = useMemo(
    () =>
      categories.filter(
        (item) =>
          !item.isBridalCategory &&
          ((item.isActive &&
            (gender === 'Men'
              ? item.audience === 'Men'
              : gender === 'Unisex'
                ? item.audience === 'Women' || item.audience === 'Men'
                : item.audience === 'Women')) ||
            item.name === existingProduct?.category)
      ),
    [categories, existingProduct, gender]
  );

  const [name, setName] = useState(existingProduct?.name ?? '');
  const [slug, setSlug] = useState(existingProduct?.slug ?? '');
  const [slugEditedManually, setSlugEditedManually] = useState(Boolean(existingProduct));
  const [sku, setSku] = useState(existingProduct?.sku ?? '');
  const [category, setCategory] = useState(
    existingProduct?.category ??
      productCategories.find((item) => item.slug === 'earrings')?.name ??
      productCategories[0]?.name ??
      'Earrings'
  );
  const [weddingEvents, setWeddingEvents] = useState<string[]>(
    existingProduct?.weddingEvents ?? []
  );
  const selectedCategoryObj = useMemo(
    () => productCategories.find((c) => c.name === category) ?? productCategories[0],
    [productCategories, category]
  );
  const jewelleryTypeOptions = useMemo(
    () => {
      const options = new Map<string, { id: string; slug: string; name: string }>();
      for (const item of JEWELLERY_TYPE_OPTIONS.filter((item) => item.slug !== 'all')) {
        options.set(item.slug, { id: item.slug, slug: item.slug, name: item.label });
      }
      for (const item of productCategories.filter(
        (item) =>
          !['womens-jewellery', 'mens-jewellery', 'girls-jewellery', 'boys-jewellery'].includes(
            item.slug
          )
      )) {
        options.set(item.slug, { id: item.id, slug: item.slug, name: item.name });
      }
      return [...options.values()];
    },
    [productCategories]
  );
  const weddingEventCollections = useMemo(
    () =>
      collections.filter(
        (item) =>
          !item.isBridalCollection &&
          !item.isWeddingOccasion &&
          weddingEvents.includes(item.slug)
      ),
    [collections, weddingEvents]
  );

  const [subcategory, setSubcategory] = useState(
    existingProduct?.subcategory ?? selectedCategoryObj?.subcategories[0] ?? ''
  );
  const [description, setDescription] = useState(existingProduct?.description ?? '');
  const [images, setImages] = useState<string[]>(
    existingProduct?.images?.length ? existingProduct.images : [ADMIN_IMAGES.jhumka]
  );
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [price, setPrice] = useState(existingProduct ? String(existingProduct.price) : '');
  const [salePrice, setSalePrice] = useState(
    existingProduct?.salePrice !== null && existingProduct?.salePrice !== undefined
      ? String(existingProduct.salePrice)
      : ''
  );
  const [stock, setStock] = useState(
    existingProduct ? String(existingProduct.stock) : '25'
  );
  const [collectionSlug, setCollectionSlug] = useState(
    existingProduct?.collectionSlug ?? 'everyday-fine-gold'
  );
  const [collectionSlugs, setCollectionSlugs] = useState<string[]>(
    existingProduct?.collectionSlugs?.filter((slug) => slug !== existingProduct.collectionSlug) ?? []
  );
  const [subcategories, setSubcategories] = useState<string[]>(
    existingProduct?.subcategories ?? []
  );
  const [jewelleryTypes, setJewelleryTypes] = useState<string[]>(
    existingProduct?.jewelleryTypes ??
      (existingProduct?.categorySlug ? [existingProduct.categorySlug] : [])
  );
  const [variations, setVariations] = useState<AdminProductVariation[]>(
    existingProduct?.variations?.length
      ? existingProduct.variations
      : [{ id: `var-${Date.now()}`, size: 'Standard', color: 'Champagne Gold', material: '22K Gold Plated' }]
  );
  const [sizesInput, setSizesInput] = useState(
    existingProduct?.sizes?.length ? existingProduct.sizes.join(', ') : 'Standard, Adjustable'
  );
  const [colorsInput, setColorsInput] = useState(
    existingProduct?.colors?.length ? existingProduct.colors.join(', ') : 'Champagne Gold, Pearl White'
  );
  const [material, setMaterial] = useState(
    existingProduct?.material ??
      existingProduct?.variations?.[0]?.material ??
      '22K Gold-Plated Brass & Freshwater Pearl'
  );
  const [tags, setTags] = useState<string[]>(existingProduct?.tags ?? ['Jewellery']);
  const [tagInput, setTagInput] = useState('');
  const [showOnHomepage, setShowOnHomepage] = useState(existingProduct?.showOnHomepage ?? true);
  const [featured, setFeatured] = useState(
    existingProduct
      ? Boolean(existingProduct.isFeatured || existingProduct.featured)
      : true
  );
  const [bestSeller, setBestSeller] = useState(existingProduct?.bestSeller ?? false);
  const [newArrival, setNewArrival] = useState(existingProduct?.newArrival ?? false);
  const [newArrivalUntil, setNewArrivalUntil] = useState(
    dateInputValue(existingProduct?.newArrivalUntil)
  );
  const [onSale, setOnSale] = useState(
    existingProduct?.onSale ??
      Boolean(existingProduct?.salePrice && existingProduct.salePrice < existingProduct.price)
  );
  const [status, setStatus] = useState<AdminProductStatus>(
    existingProduct?.status ?? 'Published'
  );
  const [error, setError] = useState<string | null>(null);
  const [rejectedImageUrls, setRejectedImageUrls] = useState<Set<string>>(new Set());
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const uploadedImagesRef = useRef(new Map<string, string>());
  const uploadControllerRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(false);
  const saveCompletedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      uploadControllerRef.current?.abort();
      if (!saveCompletedRef.current) {
        for (const publicId of uploadedImagesRef.current.keys()) {
          void deleteAdminImage(publicId).catch((cleanupError: unknown) =>
            console.error('Could not remove an unsaved product image.', cleanupError)
          );
        }
      }
    };
  }, []);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugEditedManually) {
      setSlug(slugify(val));
    }
  };

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    const cat = categories.find((c) => c.name === nextCategory);
    setSubcategory(cat?.subcategories[0] ?? '');
    setSubcategories([]);
  };

  const handleNewArrivalChange = (enabled: boolean) => {
    setNewArrival(enabled);
    if (!enabled) {
      setNewArrivalUntil('');
      return;
    }
    if (!newArrivalUntil) {
      const expiry = new Date();
      expiry.setDate(expiry.getDate() + 30);
      setNewArrivalUntil(dateInputValue(expiry));
    }
  };

  const handleFilesUpload = (
    selectedFiles: File[],
    replacement?: { index: number; url: string }
  ) => {
    if (selectedFiles.length === 0) return;
    const additionalImageCount = selectedFiles.length - (replacement ? 1 : 0);
    if (images.length + additionalImageCount > MAX_PRODUCT_IMAGE_COUNT) {
      setError(`A product can have up to ${MAX_PRODUCT_IMAGE_COUNT} images.`);
      return;
    }

    const controller = new AbortController();
    uploadControllerRef.current = controller;
    setUploadingImages(true);
    setError(null);
    void (async () => {
      let uploaded = 0;
      for (const file of selectedFiles) {
        const compressedFile = await compressProductImage(file);
        const result = await uploadAdminImage(compressedFile, {
          folder: 'starry-jewellery/products',
          maxBytes: MAX_PRODUCT_UPLOAD_BYTES,
          signal: controller.signal,
          onProgress: setUploadProgress,
        });
        uploadedImagesRef.current.set(result.publicId, result.url);
        if (!mountedRef.current) {
          void deleteAdminImage(result.publicId).catch((cleanupError: unknown) =>
            console.error('Could not remove an unsaved product image.', cleanupError)
          );
          uploadedImagesRef.current.delete(result.publicId);
          return;
        }
        setImages((prev) => {
          if (replacement && prev[replacement.index] === replacement.url) {
            const next = [...prev];
            next[replacement.index] = result.url;
            return next;
          }
          return prev.length < MAX_PRODUCT_IMAGE_COUNT && !prev.includes(result.url)
            ? [...prev, result.url]
            : prev;
        });
        if (replacement) {
          setRejectedImageUrls((prev) => {
            const next = new Set(prev);
            next.delete(replacement.url);
            return next;
          });
        }
        uploaded += 1;
      }
      if (mountedRef.current) notify(`Uploaded ${uploaded} image(s) to Cloudinary.`);
    })()
      .catch((uploadError: unknown) => {
        const message =
          uploadError instanceof Error ? uploadError.message : 'Failed to upload images.';
        if (mountedRef.current) {
          setError(message);
          notify(message, 'warning');
        }
      })
      .finally(() => {
        if (uploadControllerRef.current === controller) uploadControllerRef.current = null;
        if (mountedRef.current) {
          setUploadingImages(false);
          setUploadProgress(0);
        }
      });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    handleFilesUpload(Array.from(files));
    e.target.value = '';
  };

  const handleTogglePresetImage = (src: string) => {
    if (!images.includes(src) && images.length >= MAX_PRODUCT_IMAGE_COUNT) {
      setError(`A product can have up to ${MAX_PRODUCT_IMAGE_COUNT} images.`);
      return;
    }
    setImages((prev) => prev.includes(src)
      ? (prev.length > 1 ? prev.filter((item) => item !== src) : prev)
      : [...prev, src]);
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    setImages((prev) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  };

  const makePrimaryImage = (index: number) => {
    setImages((prev) =>
      index === 0 ? prev : [prev[index], ...prev.filter((_, imageIndex) => imageIndex !== index)]
    );
  };

  const handleAddImageUrl = () => {
    const url = imageUrlInput.trim();
    if (!isProductImageCandidateUrl(url)) {
      setError('Use a /images/ path or this store’s Cloudinary upload URL.');
      return;
    }
    if (!images.includes(url) && images.length >= MAX_PRODUCT_IMAGE_COUNT) {
      setError(`A product can have up to ${MAX_PRODUCT_IMAGE_COUNT} images.`);
      return;
    }
    setImages((prev) => (prev.includes(url) ? prev : [...prev, url]));
    setImageUrlInput('');
    setError(null);
  };

  const handleAddVariation = () => {
    setVariations((prev) => [
      ...prev,
      { id: `var-${Date.now()}-${prev.length}`, size: '', color: '', material: '' },
    ]);
  };

  const handleUpdateVariation = (
    id: string,
    field: 'size' | 'color' | 'material',
    value: string
  ) => {
    setVariations((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value } : v))
    );
  };

  const handleRemoveVariation = (id: string) => {
    setVariations((prev) => prev.filter((v) => v.id !== id));
  };

  const handleAddTag = () => {
    const clean = tagInput.trim();
    if (!clean) return;
    if (!tags.includes(clean)) {
      setTags((prev) => [...prev, clean]);
    }
    setTagInput('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadingImages) {
      setError('Wait for all image uploads to finish before saving.');
      return;
    }
    const invalidImageIndex = images.findIndex(
      (image) => !isProductImageCandidateUrl(image)
    );
    if (invalidImageIndex !== -1) {
      setRejectedImageUrls((prev) => new Set(prev).add(images[invalidImageIndex]));
      setError(
        `Image ${invalidImageIndex + 1} is hosted outside the allowed image sources. Upload a replacement or remove it before saving.`
      );
      return;
    }
    const numericPrice = Number(price);
    const numericSale = onSale && salePrice.trim() ? Number(salePrice) : null;
    const numericStock = Number(stock);

    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }
    if (!sku.trim()) {
      setError('Product SKU is required.');
      return;
    }
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setError('Regular price must be greater than Rs. 0.');
      return;
    }
    if (numericSale !== null && (Number.isNaN(numericSale) || numericSale >= numericPrice)) {
      setError('Sale price must be lower than regular price.');
      return;
    }
    if (onSale && (numericSale === null || numericSale <= 0)) {
      setError('Enter a sale price lower than the regular price to publish this product on sale.');
      return;
    }
    if (Number.isNaN(numericStock) || numericStock < 0) {
      setError('Stock quantity cannot be negative.');
      return;
    }

    setError(null);
    const parsedSizes = sizesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedColors = colorsInput
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const payload = {
      name: name.trim(),
      slug: slug.trim() || slugify(name),
      sku: sku.trim().toUpperCase(),
      category,
      gender,
      collectionSlug,
      collectionSlugs,
      subcategory: subcategory.trim(),
      subcategories,
      jewelleryTypes,
      weddingEvents,
      description: description.trim(),
      images: images.length > 0 ? images : [ADMIN_IMAGES.jhumka],
      price: Math.round(numericPrice),
      salePrice: onSale && numericSale !== null ? Math.round(numericSale) : null,
      stock: Math.floor(numericStock),
      sizes: parsedSizes.length > 0 ? parsedSizes : ['Standard'],
      colors: parsedColors.length > 0 ? parsedColors : ['Champagne Gold'],
      material: material.trim() || '22K Gold-Plated Alloy',
      variations: variations.filter((v) => v.size || v.color || v.material),
      tags,
      showOnHomepage,
      featured,
      isFeatured: featured && status === 'Published',
      bestSeller,
      newArrival,
      newArrivalUntil: newArrival
        ? new Date(
            `${newArrivalUntil || dateInputValue(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000))}T23:59:59.999`
          ).toISOString()
        : null,
      onSale,
      status,
    };

    setIsSaving(true);
    try {
      if (existingProduct) {
        await updateProduct(existingProduct.id, payload);
      } else {
        await addProduct(payload);
      }
      saveCompletedRef.current = true;
      const unusedUploads = [...uploadedImagesRef.current.entries()].filter(
        ([, url]) => !payload.images.includes(url)
      );
      uploadedImagesRef.current.clear();
      await Promise.all(
        unusedUploads.map(([publicId]) =>
          deleteAdminImage(publicId).catch((cleanupError: unknown) => {
            console.error('Could not remove an unused product image after saving.', cleanupError);
          })
        )
      );
      router.push('/admin/products');
    } catch (saveError) {
      const message =
        saveError instanceof Error
          ? saveError.message
          : 'Could not save product. Please try again.';
      const rejectedIndexes = [...message.matchAll(/images\.(\d+)/g)]
        .map((match) => Number(match[1]))
        .filter((index) => Number.isInteger(index) && index >= 0 && index < images.length);
      if (rejectedIndexes.length > 0) {
        setRejectedImageUrls((prev) => {
          const next = new Set(prev);
          for (const index of rejectedIndexes) next.add(images[index]);
          return next;
        });
      }
      setError(message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <AdminPageHeader
        title={isEditing ? 'Edit Product' : 'Add Product'}
        breadcrumbs={[
          { label: 'Dashboard', href: '/admin' },
          { label: 'Products', href: '/admin/products' },
          { label: isEditing ? existingProduct?.name ?? 'Edit' : 'Add Product' },
        ]}
        actions={
          <>
            <Link
              href="/admin/products"
              className="rounded-xl border border-[#E4D5C7] bg-white px-4 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED] transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSaving || uploadingImages}
              className="rounded-xl bg-[#5A2E1B] px-5 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer disabled:cursor-wait disabled:opacity-70"
            >
              {isSaving
                ? 'Saving…'
                : isEditing
                ? 'Update Product'
                : 'Save Product'}
            </button>
          </>
        }
      />

      {error && (
        <div className="rounded-xl border border-[#B94A3E]/35 bg-[#B94A3E]/10 px-4 py-3 text-xs font-semibold text-[#8C2E24]">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Images + Pricing + Variations */}
        <div className="lg:col-span-5 space-y-5">
          {/* Product Images */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
            <label className="block text-xs font-bold text-[#3B2117] mb-3">
              Product Images <span className="text-[#B94A3E]">*</span>
            </label>

            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DFCBB7] bg-[#FAF7F3] px-4 py-8 text-center cursor-pointer hover:border-[#5A2E1B] transition">
              <UploadCloud className="h-8 w-8 text-[#8C6D5E] mb-2" />
              <p className="text-xs font-medium text-[#5A3E31]">
                Choose images to upload
              </p>
              <p className="mt-1 text-[11px] text-[#8C6D5E]">
                {uploadingImages
                  ? `Uploading image ${uploadProgress}%`
                  : 'JPEG, PNG, WebP or AVIF · compressed below 2 MB each · max 10'}
              </p>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                multiple
                disabled={uploadingImages || isSaving}
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>

            {/* Selected thumbnails */}
            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {images.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  title={
                    !rejectedImageUrls.has(src) && isProductImageCandidateUrl(src)
                      ? undefined
                      : 'This image was rejected by the product image allowlist.'
                  }
                  className={`group relative aspect-square overflow-hidden rounded-xl border bg-[#FAF4ED] ${
                    !rejectedImageUrls.has(src) && isProductImageCandidateUrl(src)
                      ? 'border-[#EAE0D5]'
                      : 'border-[#B94A3E]'
                  }`}
                >
                  <img
                    src={src}
                    alt={`Product preview ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  {rejectedImageUrls.has(src) && (
                    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-1 bg-[#8C2E24]/90 px-1.5 py-1 text-[10px] font-semibold text-white">
                      <span>Image URL rejected</span>
                      <label
                        htmlFor={`replace-product-image-${idx}`}
                        className="cursor-pointer rounded bg-white px-1.5 py-0.5 text-[#8C2E24]"
                      >
                        Replace
                      </label>
                      <input
                        id={`replace-product-image-${idx}`}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) handleFilesUpload([file], { index: idx, url: src });
                          event.target.value = '';
                        }}
                      />
                    </div>
                  )}
                  <div className="absolute bottom-1 left-1 flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveImage(idx, -1)}
                      disabled={idx === 0}
                      aria-label={`Move image ${idx + 1} up`}
                      className="rounded-full bg-[#3B2117]/80 p-1 text-white disabled:opacity-40"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => makePrimaryImage(idx)}
                      disabled={idx === 0}
                      aria-label={`Make image ${idx + 1} primary`}
                      aria-pressed={idx === 0}
                      className="rounded-md bg-[#3B2117]/80 px-1.5 py-0.5 text-xs font-semibold text-white disabled:cursor-default"
                    >
                      {idx === 0 ? 'Primary' : 'Make primary'}
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(idx, 1)}
                      disabled={idx === images.length - 1}
                      aria-label={`Move image ${idx + 1} down`}
                      className="rounded-full bg-[#3B2117]/80 p-1 text-white disabled:opacity-40"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </button>
                  </div>
                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setImages((prev) => prev.filter((_, i) => i !== idx));
                        setRejectedImageUrls((prev) => {
                          const next = new Set(prev);
                          next.delete(src);
                          return next;
                        });
                      }}
                      aria-label="Remove image"
                      className="absolute right-1 top-1 rounded-full bg-[#3B2117]/80 p-1 text-white opacity-0 group-hover:opacity-100 transition"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[#F2E8DE]">
              <p className="text-[11px] font-semibold text-[#7A5B4C] mb-2">
                Or select from starry Studio Library:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_GALLERY.slice(0, 8).map((item) => {
                  const selected = images.includes(item.src);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleTogglePresetImage(item.src)}
                      className={`h-10 w-10 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                        selected ? 'border-[#5A2E1B] ring-2 ring-[#D8B878]/50' : 'border-[#EAE0D5] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.key}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex gap-2 border-t border-[#F2E8DE] pt-3">
              <input
                type="text"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="https://... or /images/..."
                aria-label="Product image URL"
                className="min-w-0 flex-1 rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="rounded-lg border border-[#D8B878] bg-[#FAF4ED] px-3 py-2 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0]"
              >
                Add URL
              </button>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-4">
            <h2 className="text-sm font-bold text-[#3B2117]">Pricing & Inventory</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Regular Price (PKR) <span className="text-[#B94A3E]">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="3199"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-sm text-[#3B2117] tabular-nums focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Sale Price (PKR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={salePrice}
                  onChange={(e) => {
                    setSalePrice(e.target.value);
                    if (e.target.value.trim()) setOnSale(true);
                  }}
                  placeholder="2499"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-sm text-[#3B2117] tabular-nums focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Main collection
              </label>
              <select
                value={collectionSlug}
                onChange={(e) => setCollectionSlug(e.target.value)}
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              >
                {[...new Map([
                  { slug: 'everyday-fine-gold', name: 'Everyday Fine Gold' },
                  { slug: 'royal-heritage-kundan', name: 'Royal Heritage Kundan' },
                  ...collections
                    .filter((item) => !item.isBridalCollection && !item.isWeddingOccasion)
                    .map((item) => ({ slug: item.slug, name: item.name })),
                  ...(collectionSlug && !collections.some((item) => item.slug === collectionSlug)
                    ? [{ slug: collectionSlug, name: collectionSlug }]
                    : []),
                ].map((item) => [item.slug, item])).values()].map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-[#7A5B4C]">
                Choose the primary storefront collection for this product.
              </p>
              <fieldset className="mt-3 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-3">
                <legend className="px-1 text-[11px] font-semibold text-[#3B2117]">
                  Also include in collections
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {collections
                    .filter((item) => item.isActive || collectionSlugs.includes(item.slug))
                    .map((item) => (
                      <label key={item.id} className="flex items-center gap-2 text-xs text-[#5A3E31]">
                        <input
                          type="checkbox"
                          checked={collectionSlugs.includes(item.slug)}
                          onChange={(event) =>
                            setCollectionSlugs((current) =>
                              event.target.checked
                                ? [...new Set([...current, item.slug])]
                                : current.filter((slug) => slug !== item.slug)
                            )
                          }
                          className="h-3.5 w-3.5 accent-[#5A2E1B]"
                        />
                        <span>{item.name}</span>
                      </label>
                    ))}
                </div>
                {collections.length === 0 && (
                  <p className="text-[11px] text-[#7A5B4C]">
                    Create collections in Admin → Collections to add more assignments.
                  </p>
                )}
              </fieldset>
              {weddingEventCollections.length > 0 && (
                <fieldset className="mt-3 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-3">
                  <legend className="px-1 text-[11px] font-semibold text-[#3B2117]">
                    Wedding event categories
                  </legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {weddingEventCollections.map((item) => (
                      <label key={item.id} className="flex items-center gap-2 text-xs text-[#5A3E31]">
                        <input
                          type="checkbox"
                          checked={weddingEvents.includes(item.slug)}
                          onChange={(event) =>
                            setWeddingEvents((current) =>
                              event.target.checked
                                ? [...new Set([...current, item.slug])]
                                : current.filter((slug) => slug !== item.slug)
                            )
                          }
                          className="h-3.5 w-3.5 accent-[#5A2E1B]"
                        />
                        <span>{item.name}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Stock Quantity <span className="text-[#B94A3E]">*</span>
              </label>
              <input
                type="number"
                min={0}
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-sm text-[#3B2117] tabular-nums focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Merchandising Toggles & Status */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-4">
            <h2 className="text-sm font-bold text-[#3B2117]">Visibility & Flags</h2>

            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1.5">
                Product Status
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Published', 'Draft'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(st)}
                    className={`rounded-xl border py-2 text-xs font-semibold transition cursor-pointer ${
                      status === st
                        ? 'border-[#5A2E1B] bg-[#5A2E1B] text-[#FFF8F1]'
                        : 'border-[#E4D5C7] bg-[#FAF7F3] text-[#5A3E31] hover:bg-[#F1DFD0]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              {[
                { label: 'Show on Homepage', checked: showOnHomepage, onChange: setShowOnHomepage },
                { label: 'Featured Product', checked: featured, onChange: setFeatured },
                { label: 'Best Seller', checked: bestSeller, onChange: setBestSeller },
                { label: 'New Arrival', checked: newArrival, onChange: handleNewArrivalChange },
                {
                  label: 'Sale Product',
                  checked: onSale,
                  onChange: (enabled: boolean) => {
                    setOnSale(enabled);
                    if (!enabled) setSalePrice('');
                  },
                },
              ].map((toggle) => (
                <div
                  key={toggle.label}
                  className="flex items-center justify-between rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] px-3.5 py-2.5"
                >
                  <span className="text-xs font-semibold text-[#3B2117]">{toggle.label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggle.checked}
                    aria-label={toggle.label}
                    onClick={() => toggle.onChange(!toggle.checked)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                      toggle.checked ? 'bg-[#5A2E1B]' : 'bg-[#DCCABB]'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                        toggle.checked ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
            {newArrival && (
              <div>
                <label
                  htmlFor="new-arrival-until"
                  className="mb-1.5 block text-xs font-semibold text-[#3B2117]"
                >
                  New Arrival expiry
                </label>
                <input
                  id="new-arrival-until"
                  type="date"
                  value={newArrivalUntil}
                  onChange={(event) => setNewArrivalUntil(event.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Basic Info + Variations + Tags */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Product Name <span className="text-[#B94A3E]">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Elegant Pearl Jhumka"
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="max-w-sm">
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Audience <span className="text-[#B94A3E]">*</span>
              </label>
              <select
                value={gender}
                onChange={(e) => {
                  const nextGender = e.target.value as 'Women' | 'Men' | 'Unisex' | 'Girls';
                  setGender(nextGender);
                  const nextCategory = categories.find(
                    (item) =>
                      item.isActive &&
                      (nextGender === 'Men'
                        ? item.audience === 'Men'
                        : nextGender === 'Unisex'
                          ? item.audience === 'Women' || item.audience === 'Men'
                          : item.audience === 'Women')
                  );
                  if (nextCategory) setCategory(nextCategory.name);
                }}
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              >
                <option value="Women">Women</option>
                <option value="Men">Men</option>
                <option value="Unisex">Unisex</option>
                <option value="Girls">Girls</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Slug <span className="text-[#B94A3E]">*</span>
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlugEditedManually(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="elegant-pearl-jhumka"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  SKU <span className="text-[#B94A3E]">*</span>
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="EJ-001"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] uppercase focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Category <span className="text-[#B94A3E]">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                >
                  {productCategories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Subcategory
                </label>
                {selectedCategoryObj && selectedCategoryObj.subcategories.length > 0 ? (
                  <select
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  >
                    {selectedCategoryObj.subcategories.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                    <option value="Custom">Other / General</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    placeholder="Pearl Earrings"
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <fieldset className="rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-3">
                <legend className="px-1 text-xs font-semibold text-[#3B2117]">
                  Subcategories
                </legend>
                {selectedCategoryObj?.subcategories.length ? (
                  <div className="max-h-44 space-y-2 overflow-y-auto">
                    {selectedCategoryObj.subcategories.map((item) => (
                      <label key={item} className="flex items-center gap-2 text-xs text-[#5A3E31]">
                        <input
                          type="checkbox"
                          checked={subcategories.includes(item)}
                          onChange={(event) =>
                            setSubcategories((current) =>
                              event.target.checked
                                ? [...new Set([...current, item])]
                                : current.filter((value) => value !== item)
                            )
                          }
                          className="h-3.5 w-3.5 accent-[#5A2E1B]"
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] leading-5 text-[#7A5B4C]">
                    Add child categories in Admin → Categories to manage subcategories.
                  </p>
                )}
              </fieldset>

              <fieldset className="rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-3">
                <legend className="px-1 text-xs font-semibold text-[#3B2117]">
                  Jewellery types
                </legend>
                <div className="max-h-44 space-y-2 overflow-y-auto">
                  {jewelleryTypeOptions.map((item) => (
                    <label key={item.id} className="flex items-center gap-2 text-xs text-[#5A3E31]">
                      <input
                        type="checkbox"
                        checked={jewelleryTypes.includes(item.slug)}
                        onChange={(event) =>
                          setJewelleryTypes((current) =>
                            event.target.checked
                              ? [...new Set([...current, item.slug])]
                              : current.filter((slug) => slug !== item.slug)
                          )
                        }
                        className="h-3.5 w-3.5 accent-[#5A2E1B]"
                      />
                      <span>{item.name}</span>
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-[10px] leading-4 text-[#7A5B4C]">
                  Manage jewellery types from Admin → Categories.
                </p>
              </fieldset>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe craftsmanship, stone work, plating finish, and ideal occasions..."
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Sizes (comma-separated)
                </label>
                <input
                  type="text"
                  value={sizesInput}
                  onChange={(e) => setSizesInput(e.target.value)}
                  placeholder="2.4, 2.6, 2.8"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Colors / Finishes
                </label>
                <input
                  type="text"
                  value={colorsInput}
                  onChange={(e) => setColorsInput(e.target.value)}
                  placeholder="Champagne Gold, Pearl White"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Primary Material
                </label>
                <input
                  type="text"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  placeholder="22K Gold-Plated Brass & Pearl"
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Variations Builder */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#3B2117]">Product Variations</h2>
                <p className="text-[11px] text-[#7A5B4C]">
                  Specify size, color finish, and material options.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddVariation}
                className="inline-flex items-center gap-1 rounded-xl border border-[#D8B878] bg-[#FAF4ED] px-3 py-1.5 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Variation
              </button>
            </div>

            <div className="space-y-2.5">
              {variations.map((v) => (
                <div
                  key={v.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] p-2.5"
                >
                  <input
                    type="text"
                    value={v.size}
                    onChange={(e) => handleUpdateVariation(v.id, 'size', e.target.value)}
                    placeholder="Size (e.g. 2.4 / Medium)"
                    className="sm:col-span-4 rounded-lg border border-[#E4D5C7] bg-white px-2.5 py-1.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={v.color}
                    onChange={(e) => handleUpdateVariation(v.id, 'color', e.target.value)}
                    placeholder="Color (e.g. Champagne Gold)"
                    className="sm:col-span-4 rounded-lg border border-[#E4D5C7] bg-white px-2.5 py-1.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={v.material}
                    onChange={(e) => handleUpdateVariation(v.id, 'material', e.target.value)}
                    placeholder="Material (e.g. Brass & Pearl)"
                    className="sm:col-span-3 rounded-lg border border-[#E4D5C7] bg-white px-2.5 py-1.5 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveVariation(v.id)}
                    aria-label="Remove variation"
                    className="sm:col-span-1 flex items-center justify-center rounded-lg p-1.5 text-[#8C6D5E] hover:bg-[#FDE9E7] hover:text-[#B94A3E]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Product Tags */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-3">
            <h2 className="text-sm font-bold text-[#3B2117]">Product Tags</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                placeholder="Type a tag (e.g. Eid, Bridal, Pearl) and press Enter"
                className="flex-1 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="rounded-xl border border-[#E4D5C7] bg-white px-4 py-2 text-xs font-semibold text-[#3B2117] hover:bg-[#FAF4ED]"
              >
                Add Tag
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F1DFD0] px-2.5 py-1 text-[11px] font-semibold text-[#5A2E1B]"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                    aria-label={`Remove ${tag}`}
                    className="hover:text-[#B94A3E]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

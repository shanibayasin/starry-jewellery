'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Plus, Search, Star, Trash2 } from 'lucide-react';
import type { CategoryInfo, Product } from '@/types/store';
import type { StoreCollection } from '@/services/collectionService';
import { BRIDAL_JEWELLERY_TYPES, BRIDAL_ROOT_COLLECTION_SLUG } from '@/lib/bridalCatalog';
import { deleteAdminImage, uploadAdminImage } from '@/lib/adminImageUpload';
import { compressProductImage } from '@/lib/productImageCompression';
import { MAX_PRODUCT_IMAGE_COUNT, MAX_PRODUCT_UPLOAD_BYTES } from '@/lib/productImageRules';
import {
  bridalAdminRequest,
  BridalNotice,
  BridalPageHeader,
  bridalButtonClass,
  bridalInputClass,
} from './BridalAdminShared';

type ProductListResponse = { products: Product[]; total: number };
type ProductFormState = {
  id?: string;
  name: string;
  description: string;
  category: string;
  price: string;
  discountPrice: string;
  sku: string;
  stock: string;
  material: string;
  weight: string;
  images: string[];
  jewelleryTypes: string[];
  bridalStyles: string[];
  weddingEvents: string[];
  isFeatured: boolean;
  isActive: boolean;
};

const emptyProduct: ProductFormState = {
  name: '',
  description: '',
  category: '',
  price: '',
  discountPrice: '',
  sku: '',
  stock: '0',
  material: 'Bridal Jewellery',
  weight: 'Standard',
  images: [],
  jewelleryTypes: [],
  bridalStyles: [],
  weddingEvents: [],
  isFeatured: false,
  isActive: true,
};

function toProductForm(product: Product): ProductFormState {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    category: product.categoryId ?? product.category,
    price: String(product.price),
    discountPrice:
      product.discountPrice !== null && product.discountPrice !== undefined
        ? String(product.discountPrice)
        : '',
    sku: product.sku,
    stock: String(product.stock),
    material: product.material,
    weight: product.weight || 'Standard',
    images: product.images,
    jewelleryTypes: product.jewelleryTypes ?? [],
    bridalStyles: product.bridalStyles ?? [],
    weddingEvents: product.weddingEvents ?? [],
    isFeatured: product.isFeatured,
    isActive: product.isActive,
  };
}

function BridalProductEditor({
  product,
  categories,
  occasions,
  defaultOccasion,
  onClose,
  onSaved,
}: {
  product: Product | null;
  categories: CategoryInfo[];
  occasions: StoreCollection[];
  defaultOccasion?: string;
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const [form, setForm] = useState<ProductFormState>(
    product
      ? toProductForm(product)
      : {
          ...emptyProduct,
          weddingEvents: defaultOccasion ? [defaultOccasion] : [],
        }
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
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
            console.error('Could not remove an unsaved Bridal product image.', cleanupError)
          );
        }
      }
    };
  }, []);

  function update<K extends keyof ProductFormState>(key: K, value: ProductFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function uploadImages(files: FileList | null) {
    if (!files?.length) return;
    if (form.images.length + files.length > MAX_PRODUCT_IMAGE_COUNT) {
      setError(`A product can have up to ${MAX_PRODUCT_IMAGE_COUNT} images.`);
      return;
    }
    const controller = new AbortController();
    uploadControllerRef.current = controller;
    setUploading(true);
    setError('');
    try {
      for (const file of Array.from(files)) {
        const compressedFile = await compressProductImage(file);
        if (controller.signal.aborted) return;
        const uploaded = await uploadAdminImage(compressedFile, {
          folder: 'starry-jewellery/products',
          maxBytes: MAX_PRODUCT_UPLOAD_BYTES,
          signal: controller.signal,
        });
        uploadedImagesRef.current.set(uploaded.publicId, uploaded.url);
        if (!mountedRef.current) {
          void deleteAdminImage(uploaded.publicId).catch((cleanupError: unknown) =>
            console.error('Could not remove an unsaved Bridal product image.', cleanupError)
          );
          uploadedImagesRef.current.delete(uploaded.publicId);
          return;
        }
        setForm((current) => ({
          ...current,
          images:
            current.images.length < MAX_PRODUCT_IMAGE_COUNT &&
            !current.images.includes(uploaded.url)
              ? [...current.images, uploaded.url]
              : current.images,
        }));
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Product image upload failed.');
    } finally {
      setUploading(false);
    }
  }

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        category: form.category,
        gender: 'Women',
        productType: 'Fashion Jewelry',
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
        images: form.images,
        sku: form.sku.trim(),
        stock: Number(form.stock),
        material: form.material.trim(),
        weight: form.weight.trim(),
        jewelleryTypes: form.jewelleryTypes,
        bridalStyles: form.bridalStyles,
        weddingEvents: form.weddingEvents,
        collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG,
        collectionSlugs: [BRIDAL_ROOT_COLLECTION_SLUG],
        featured: form.isFeatured,
        isFeatured: form.isFeatured,
        isActive: form.isActive,
      };
      await bridalAdminRequest(
        form.id
          ? `/api/admin/bridal/products/${encodeURIComponent(form.id)}`
          : '/api/admin/bridal/products',
        {
          method: form.id ? 'PUT' : 'POST',
          body: JSON.stringify(payload),
        }
      );
      saveCompletedRef.current = true;
      const unusedUploads = [...uploadedImagesRef.current.entries()].filter(
        ([, url]) => !form.images.includes(url)
      );
      uploadedImagesRef.current.clear();
      await Promise.all(
        unusedUploads.map(([publicId]) =>
          deleteAdminImage(publicId).catch((cleanupError: unknown) => {
            console.error('Could not remove an unused Bridal image after saving.', cleanupError);
          })
        )
      );
      await onSaved();
      onClose();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save Bridal product.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#21140F]/55 p-3 sm:p-6">
      <form onSubmit={saveProduct} className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#FFFCF8] p-5 shadow-2xl sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A16D3C]">Bridal Management</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#3B2117]">{product ? 'Edit Bridal product' : 'Add Bridal product'}</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg px-3 py-1.5 text-sm text-[#725847] hover:bg-[#F3E9DD]">Close</button>
        </div>
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Product name *</span>
            <input required minLength={2} maxLength={140} className={bridalInputClass} value={form.name} onChange={(event) => update('name', event.target.value)} />
          </label>
          <label className="sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Description *</span>
            <textarea required minLength={10} maxLength={3000} rows={3} className={bridalInputClass} value={form.description} onChange={(event) => update('description', event.target.value)} />
          </label>
          <label>
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Bridal category *</span>
            <select required className={bridalInputClass} value={form.category} onChange={(event) => update('category', event.target.value)}>
              <option value="">Select a category</option>
              {categories.filter((category) => !category.isJewelleryStyle && (category.isActive || category.id === form.category)).map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">SKU *</span>
            <input required minLength={2} maxLength={60} className={bridalInputClass} value={form.sku} onChange={(event) => update('sku', event.target.value)} placeholder="BRD-0001" />
          </label>
          <label>
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Price (PKR) *</span>
            <input required min={1} type="number" className={bridalInputClass} value={form.price} onChange={(event) => update('price', event.target.value)} />
          </label>
          <label>
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Discount price (PKR)</span>
            <input min={0} type="number" className={bridalInputClass} value={form.discountPrice} onChange={(event) => update('discountPrice', event.target.value)} />
          </label>
          <label>
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Stock *</span>
            <input required min={0} type="number" className={bridalInputClass} value={form.stock} onChange={(event) => update('stock', event.target.value)} />
          </label>
          <label>
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Material *</span>
            <input required minLength={2} maxLength={100} className={bridalInputClass} value={form.material} onChange={(event) => update('material', event.target.value)} />
          </label>
          <label>
            <span className="mb-1 block text-xs font-semibold text-[#5A3E31]">Weight / size *</span>
            <input required className={bridalInputClass} value={form.weight} onChange={(event) => update('weight', event.target.value)} />
          </label>
          <fieldset className="rounded-xl border border-[#E8DCCB] p-3">
            <legend className="px-1 text-xs font-semibold text-[#5A3E31]">Jewellery type *</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {BRIDAL_JEWELLERY_TYPES.map((type) => (
                <label key={type.slug} className="flex items-center gap-2 text-xs text-[#5A3E31]">
                  <input
                    type="checkbox"
                    checked={form.jewelleryTypes.includes(type.slug)}
                    onChange={(event) =>
                      update(
                        'jewelleryTypes',
                        event.target.checked
                          ? [...new Set([...form.jewelleryTypes, type.slug])]
                          : form.jewelleryTypes.filter((value) => value !== type.slug)
                      )
                    }
                  />
                  {type.label}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="rounded-xl border border-[#E8DCCB] p-3">
            <legend className="px-1 text-xs font-semibold text-[#5A3E31]">Jewellery styles</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {categories
                .filter(
                  (category) =>
                    category.isJewelleryStyle &&
                    (category.isActive || form.bridalStyles.includes(category.slug))
                )
                .map((style) => (
                  <label key={style.id} className="flex items-center gap-2 text-xs text-[#5A3E31]">
                    <input
                      type="checkbox"
                      checked={form.bridalStyles.includes(style.slug)}
                      onChange={(event) =>
                        update(
                          'bridalStyles',
                          event.target.checked
                            ? [...new Set([...form.bridalStyles, style.slug])]
                            : form.bridalStyles.filter((value) => value !== style.slug)
                        )
                      }
                    />
                    {style.name}
                  </label>
                ))}
            </div>
            {!categories.some((category) => category.isJewelleryStyle && category.isActive) && (
              <p className="text-xs text-[#8A7363]">Create jewellery styles before assigning them.</p>
            )}
          </fieldset>
          <fieldset className="rounded-xl border border-[#E8DCCB] p-3">
            <legend className="px-1 text-xs font-semibold text-[#5A3E31]">Wedding occasion</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {occasions.map((occasion) => (
                <label key={occasion.id} className="flex items-center gap-2 text-xs text-[#5A3E31]">
                  <input
                    type="checkbox"
                    checked={form.weddingEvents.includes(occasion.slug)}
                    onChange={(event) =>
                      update(
                        'weddingEvents',
                        event.target.checked
                          ? [...new Set([...form.weddingEvents, occasion.slug])]
                          : form.weddingEvents.filter((value) => value !== occasion.slug)
                      )
                    }
                  />
                  {occasion.name}
                </label>
              ))}
            </div>
            {occasions.length === 0 && <p className="text-xs text-[#8A7363]">Create wedding occasions before assigning them.</p>}
          </fieldset>
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-semibold text-[#5A3E31]">Product images</span>
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/avif"
              disabled={uploading}
              onChange={(event) => {
                void uploadImages(event.target.files);
                event.currentTarget.value = '';
              }}
              className="block w-full text-xs text-[#725847] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F1E2D1] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#5A2E1B]"
            />
            <p className="mt-2 text-xs text-[#806B5C]">
              Images are optional until uploaded. The storefront uses a neutral placeholder meanwhile.
            </p>
            {uploading && <p role="status" className="mt-2 text-xs text-[#806B5C]">Uploading product images to Cloudinary…</p>}
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {form.images.length ? (
                form.images.map((image, index) => (
                  <div key={`${image}-${index}`} className="relative">
                    <img src={image} alt={`Product image ${index + 1}`} className="aspect-square w-full rounded-lg object-cover" />
                    <button type="button" onClick={() => update('images', form.images.filter((_, current) => current !== index))} aria-label={`Remove product image ${index + 1}`} className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-red-700 shadow"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                ))
              ) : (
                <div className="relative aspect-square overflow-hidden rounded-lg border border-[#E8DCCB] bg-[#F7F1E8]">
                  <img src="/images/product-placeholder.svg" alt="Product image pending upload" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-[#5A3E31]">
            <input type="checkbox" checked={form.isFeatured} onChange={(event) => update('isFeatured', event.target.checked)} />
            Featured Bridal product
          </label>
          <label className="flex items-center gap-2 text-sm text-[#5A3E31]">
            <input type="checkbox" checked={form.isActive} onChange={(event) => update('isActive', event.target.checked)} />
            Active and visible in Bridal collection
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2 border-t border-[#EFE5DA] pt-4">
          <button type="button" onClick={onClose} className="rounded-lg border border-[#D8C5B2] px-4 py-2.5 text-sm font-semibold text-[#5A3E31]">Cancel</button>
          <button type="submit" disabled={saving || uploading || !form.jewelleryTypes.length} className={bridalButtonClass}>
            {saving ? 'Saving…' : product ? 'Save changes' : 'Add Bridal product'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function BridalProductsManager({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [occasions, setOccasions] = useState<StoreCollection[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [occasion, setOccasion] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editing, setEditing] = useState<Product | null | undefined>();

  useEffect(() => {
    const occasionFromUrl = new URLSearchParams(window.location.search).get('occasion');
    if (occasionFromUrl && occasions.some((item) => item.slug === occasionFromUrl)) {
      setOccasion(occasionFromUrl);
    }
  }, [occasions]);

  const loadProducts = useCallback(async () => {
    const query = new URLSearchParams({ limit: '100' });
    if (search.trim()) query.set('q', search.trim());
    if (type) query.set('type', type);
    if (occasion) query.set('occasion', occasion);
    if (status) query.set('status', status);
    if (featuredOnly) query.set('featured', 'true');
    const result = await bridalAdminRequest<ProductListResponse>(
      `/api/admin/bridal/products?${query.toString()}`
    );
    setProducts(result.products);
  }, [featuredOnly, occasion, search, status, type]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadProducts()
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Could not load Bridal products.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadProducts]);

  useEffect(() => {
    let active = true;
    Promise.all([
      bridalAdminRequest<{ categories: CategoryInfo[] }>('/api/admin/bridal/categories'),
      bridalAdminRequest<{ occasions: StoreCollection[] }>('/api/admin/bridal/occasions'),
    ])
      .then(([categoryResult, occasionResult]) => {
        if (!active) return;
        setCategories(categoryResult.categories);
        setOccasions(occasionResult.occasions);
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Could not load Bridal products.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const title = featuredOnly ? 'Featured Bridal Products' : 'Bridal Products';
  const visibleProducts = useMemo(
    () => featuredOnly ? products.filter((product) => product.isFeatured) : products,
    [featuredOnly, products]
  );

  async function saveChanges() {
    await loadProducts();
    setSuccess('Bridal product changes saved.');
    setError('');
  }

  async function removeProduct(product: Product) {
    if (!window.confirm(`Delete "${product.name}" from the Bridal catalogue?`)) return;
    try {
      await bridalAdminRequest(`/api/admin/bridal/products/${encodeURIComponent(product.id)}`, { method: 'DELETE' });
      await loadProducts();
      setSuccess('Bridal product deleted.');
      setError('');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Could not delete Bridal product.');
    }
  }

  async function toggleFeatured(product: Product) {
    try {
      await bridalAdminRequest(`/api/admin/bridal/products/${encodeURIComponent(product.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ isFeatured: !product.isFeatured }),
      });
      await loadProducts();
      setSuccess(product.isFeatured ? 'Removed from featured Bridal products.' : 'Added to featured Bridal products.');
      setError('');
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Could not update featured status.');
    }
  }

  return (
    <div className="mx-auto max-w-7xl">
      <BridalPageHeader
        title={title}
        description={featuredOnly
          ? 'Choose which Bridal products appear in the featured collection.'
          : 'Create and manage Bridal products without mixing them into General Jewellery management.'}
        action={!featuredOnly ? (
          <button type="button" onClick={() => setEditing(null)} className={bridalButtonClass}>
            <Plus className="mr-2 h-4 w-4" /> Add Bridal product
          </button>
        ) : undefined}
      />
      <BridalNotice error={error} success={success} />
      <section className="mb-5 grid gap-3 rounded-2xl border border-[#E8DCCB] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} className={`${bridalInputClass} pl-9`} placeholder="Search Bridal products" />
        </label>
        <select value={type} onChange={(event) => setType(event.target.value)} className={bridalInputClass}>
          <option value="">All jewellery types</option>
          {BRIDAL_JEWELLERY_TYPES.map((item) => <option key={item.slug} value={item.slug}>{item.label}</option>)}
        </select>
        <select value={occasion} onChange={(event) => setOccasion(event.target.value)} className={bridalInputClass}>
          <option value="">All wedding occasions</option>
          {occasions.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
        </select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className={bridalInputClass}>
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </section>
      {loading ? (
        <p role="status" className="rounded-2xl border border-[#E8DCCB] bg-white p-8 text-sm text-[#7A5B4C]">Loading Bridal products…</p>
      ) : visibleProducts.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-[#F6EEE5]">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold ${product.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'}`}>{product.isActive ? 'Active' : 'Inactive'}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-semibold text-[#3B2117]">{product.name}</h2>
                    <p className="mt-1 text-xs text-[#8A7363]">{product.sku} · Stock {product.stock}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold tabular-nums text-[#5A2E1B]">PKR {Number(product.discountPrice ?? product.pricePkr).toLocaleString()}</p>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#806B5C]">{product.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(product.jewelleryTypes ?? []).slice(0, 3).map((item) => (
                    <span key={item} className="rounded-full bg-[#F5EBDD] px-2 py-1 text-[10px] text-[#70452C]">{BRIDAL_JEWELLERY_TYPES.find((typeItem) => typeItem.slug === item)?.label ?? item}</span>
                  ))}
                  {(product.weddingEvents ?? []).slice(0, 2).map((item) => (
                    <span key={item} className="rounded-full bg-[#F8E8E8] px-2 py-1 text-[10px] text-[#81454A]">{occasions.find((entry) => entry.slug === item)?.name ?? item}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F1E8DE] pt-3">
                  <button type="button" onClick={() => void toggleFeatured(product)} className={`inline-flex items-center gap-1.5 text-xs font-semibold ${product.isFeatured ? 'text-[#9A7138]' : 'text-[#8A7363]'}`}>
                    <Star className={`h-4 w-4 ${product.isFeatured ? 'fill-current' : ''}`} /> {product.isFeatured ? 'Featured' : 'Feature'}
                  </button>
                  <div className="flex gap-2">
                    {!featuredOnly && <button type="button" onClick={() => setEditing(product)} className="rounded-lg border border-[#D8C5B2] px-3 py-1.5 text-xs font-semibold text-[#5A3E31] hover:bg-[#FFF8F1]">Edit</button>}
                    {!featuredOnly && <button type="button" onClick={() => void removeProduct(product)} aria-label={`Delete ${product.name}`} className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#D8C5B2] bg-white p-10 text-center text-sm text-[#806B5C]">
          {featuredOnly ? 'No featured Bridal products match the current filters.' : 'No Bridal products found. Add your first Bridal product to begin.'}
        </p>
      )}
      {editing !== undefined && (
        <BridalProductEditor
          product={editing}
          categories={categories}
          occasions={occasions}
          defaultOccasion={occasion}
          onClose={() => setEditing(undefined)}
          onSaved={saveChanges}
        />
      )}
    </div>
  );
}

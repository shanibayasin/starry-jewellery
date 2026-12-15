'use client';

import { useCallback, useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Edit2,
  ImagePlus,
  LoaderCircle,
  Plus,
  Search,
  Save,
  UploadCloud,
  X,
} from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { getWeddingImageFolderSlug } from '@/lib/collectionRoutes';
import { slugify } from '@/lib/validators';
import type { StoreCollection } from '@/services/collectionService';
import type { Product } from '@/types/store';

interface CollectionListResponse {
  collections: StoreCollection[];
  source: 'mongodb' | 'static';
  error?: string;
}

interface ProductListResponse {
  products: Product[];
  totalPages: number;
  source: 'mongodb' | 'static';
  error?: string;
}

interface OccasionForm {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  displayOrder: string;
  isActive: boolean;
}

interface ProductEdit {
  price: string;
  stock: string;
}

async function readJson<T>(response: Response, fallback: string): Promise<T> {
  const data = (await response.json()) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || fallback);
  return data;
}

const EMPTY_FORM: OccasionForm = {
  name: '',
  slug: '',
  subtitle: '',
  description: '',
  displayOrder: '1',
  isActive: true,
};

export default function AdminWeddingCollectionsPage() {
  const [collections, setCollections] = useState<StoreCollection[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);
  const [collectionSearch, setCollectionSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [assignmentSearch, setAssignmentSearch] = useState('');
  const [assignmentId, setAssignmentId] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<StoreCollection | null>(null);
  const [form, setForm] = useState<OccasionForm>(EMPTY_FORM);
  const [slugEdited, setSlugEdited] = useState(false);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [savingCollection, setSavingCollection] = useState(false);
  const [savingProductId, setSavingProductId] = useState<string | null>(null);
  const [uploadingProductId, setUploadingProductId] = useState<string | null>(null);
  const [assigning, setAssigning] = useState(false);
  const [productEdits, setProductEdits] = useState<Record<string, ProductEdit>>({});

  const loadData = useCallback(async (preferredCollectionId?: string) => {
    setLoading(true);
    setLoadError(null);
    try {
      const [collectionResponse, firstProductsResponse] = await Promise.all([
        fetch('/api/collections?includeInactive=true&kind=wedding', {
          cache: 'no-store',
          credentials: 'same-origin',
        }),
        fetch('/api/products?includeInactive=true&limit=100&page=1', {
          cache: 'no-store',
          credentials: 'same-origin',
        }),
      ]);
      const collectionData = await readJson<CollectionListResponse>(
        collectionResponse,
        'Could not load wedding occasions.'
      );
      const firstProductPage = await readJson<ProductListResponse>(
        firstProductsResponse,
        'Could not load products.'
      );
      if (collectionData.source !== 'mongodb' || firstProductPage.source !== 'mongodb') {
        throw new Error('Wedding collection management requires the MongoDB catalog.');
      }

      const allProducts = [...firstProductPage.products];
      for (let page = 2; page <= firstProductPage.totalPages; page += 1) {
        const response = await fetch(
          `/api/products?includeInactive=true&limit=100&page=${page}`,
          { cache: 'no-store', credentials: 'same-origin' }
        );
        const data = await readJson<ProductListResponse>(response, `Could not load products page ${page}.`);
        if (data.source !== 'mongodb') {
          throw new Error('Wedding collection products are not connected to MongoDB.');
        }
        allProducts.push(...data.products);
      }

      setCollections(collectionData.collections);
      setProducts(allProducts);
      setSelectedId((current) => {
        const preferred = collectionData.collections.find(
          (collection) => collection.id === preferredCollectionId
        );
        if (preferred) return preferred.id;
        if (collectionData.collections.some((collection) => collection.id === current)) {
          return current;
        }
        return collectionData.collections[0]?.id ?? '';
      });
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load wedding collections.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(
    () => () => {
      if (coverPreview?.startsWith('blob:')) URL.revokeObjectURL(coverPreview);
    },
    [coverPreview]
  );

  const selectedCollection = collections.find((collection) => collection.id === selectedId) ?? null;
  const weddingSlugs = useMemo(
    () => new Set(collections.map((collection) => collection.slug)),
    [collections]
  );

  const filteredCollections = useMemo(() => {
    const query = collectionSearch.trim().toLowerCase();
    return [...collections]
      .sort((left, right) => left.displayOrder - right.displayOrder || left.name.localeCompare(right.name))
      .filter(
        (collection) =>
          !query ||
          collection.name.toLowerCase().includes(query) ||
          collection.slug.toLowerCase().includes(query)
      );
  }, [collectionSearch, collections]);

  const occasionProducts = useMemo(() => {
    if (!selectedCollection) return [];
    const query = productSearch.trim().toLowerCase();
    return products.filter((product) => {
      const belongs =
        product.collection === selectedCollection.slug ||
        selectedCollection.productIds.includes(product.id);
      const matches =
        !query ||
        `${product.name} ${product.sku} ${product.categoryLabel} ${product.category}`
          .toLowerCase()
          .includes(query);
      return belongs && matches;
    });
  }, [productSearch, products, selectedCollection]);

  const assignableProducts = useMemo(() => {
    if (!selectedCollection) return [];
    const query = assignmentSearch.trim().toLowerCase();
    return products.filter((product) => {
      const belongsToWeddingCollection = weddingSlugs.has(product.collection);
      const matches =
        !query ||
        `${product.name} ${product.sku} ${product.categoryLabel} ${product.category}`
          .toLowerCase()
          .includes(query);
      return (
        product.collection !== selectedCollection.slug &&
        !belongsToWeddingCollection &&
        matches
      );
    });
  }, [assignmentSearch, products, selectedCollection, weddingSlugs]);

  const uploadImage = async (file: File, occasionSlug: string) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append(
      'folder',
      `starry-jewellery/wedding/${getWeddingImageFolderSlug(occasionSlug)}`
    );
    const response = await fetch('/api/upload', {
      method: 'POST',
      credentials: 'same-origin',
      body: formData,
    });
    const uploaded = await readJson<{ url: string; publicId: string }>(
      response,
      'Cloudinary image upload failed.'
    );
    if (!uploaded.url.startsWith('https://res.cloudinary.com/') || !uploaded.publicId) {
      throw new Error('Cloudinary returned an invalid image URL or public ID.');
    }
    return uploaded;
  };

  const openNewCollection = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, displayOrder: String(collections.length + 1) });
    setSlugEdited(false);
    setCoverFile(null);
    setCoverPreview(null);
    setFeedback(null);
    setEditorOpen(true);
  };

  const openCollectionEditor = (collection: StoreCollection) => {
    setEditing(collection);
    setForm({
      name: collection.name,
      slug: collection.slug,
      subtitle: collection.subtitle,
      description: collection.description,
      displayOrder: String(collection.displayOrder),
      isActive: collection.isActive,
    });
    setSlugEdited(true);
    setCoverFile(null);
    setCoverPreview(collection.image);
    setFeedback(null);
    setEditorOpen(true);
  };

  const handleCoverSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFeedback({ message: 'Choose a valid image file.', isError: true });
      return;
    }
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const saveCollection = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingCollection(true);
    setFeedback(null);
    try {
      const name = form.name.trim();
      const slug = editing?.slug ?? slugify(form.slug || name);
      if (!name || !slug) throw new Error('Enter a collection name and URL slug.');
      if (!editing && !coverFile) throw new Error('Upload a cover image before creating the occasion.');

      let image = editing?.image ?? '';
      let cloudinaryPublicId = editing?.cloudinaryPublicId ?? '';
      if (coverFile) {
        const uploaded = await uploadImage(coverFile, slug);
        image = uploaded.url;
        cloudinaryPublicId = uploaded.publicId;
      }

      const payload = {
        name,
        slug,
        subtitle: form.subtitle.trim(),
        description: form.description.trim(),
        image,
        cloudinaryPublicId,
        displayOrder: Number(form.displayOrder),
        isActive: form.isActive,
        featuredOnHome: editing?.featuredOnHome ?? false,
        isWeddingOccasion: true,
      };
      const response = await fetch(
        editing ? `/api/collections/${encodeURIComponent(editing.id)}` : '/api/collections',
        {
          method: editing ? 'PUT' : 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      const result = await readJson<{ collection: StoreCollection }>(
        response,
        'Could not save the wedding occasion.'
      );
      setEditorOpen(false);
      setCoverFile(null);
      setCoverPreview(null);
      setFeedback({ message: `${result.collection.name} saved to MongoDB.`, isError: false });
      await loadData(result.collection.id);
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not save the wedding occasion.',
        isError: true,
      });
    } finally {
      setSavingCollection(false);
    }
  };

  const toggleCollection = async (collection: StoreCollection) => {
    setFeedback(null);
    try {
      const response = await fetch(`/api/collections/${encodeURIComponent(collection.id)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !collection.isActive }),
      });
      await readJson<{ collection: StoreCollection }>(response, 'Could not change occasion status.');
      setFeedback({
        message: `${collection.name} ${collection.isActive ? 'deactivated' : 'activated'}.`,
        isError: false,
      });
      await loadData(collection.id);
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not change occasion status.',
        isError: true,
      });
    }
  };

  const saveProductDetails = async (product: Product) => {
    const edits = productEdits[product.id] ?? {
      price: String(product.price),
      stock: String(product.stock),
    };
    const price = Number(edits.price);
    const stock = Number(edits.stock);
    if (!Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      setFeedback({ message: 'Enter a positive PKR price and a whole-number stock quantity.', isError: true });
      return;
    }

    setSavingProductId(product.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price, stock }),
      });
      const result = await readJson<{ product: Product }>(response, 'Could not update product details.');
      setProducts((current) =>
        current.map((item) => (item.id === product.id ? result.product : item))
      );
      setProductEdits((current) => {
        const next = { ...current };
        delete next[product.id];
        return next;
      });
      setFeedback({ message: `${product.name} price and stock saved.`, isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not update product details.',
        isError: true,
      });
    } finally {
      setSavingProductId(null);
    }
  };

  const replaceProductImage = async (product: Product, file: File) => {
    if (!selectedCollection) return;
    setUploadingProductId(product.id);
    setFeedback(null);
    try {
      const uploaded = await uploadImage(file, selectedCollection.slug);
      const response = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          images: [uploaded.url],
          cloudinaryPublicIds: [uploaded.publicId],
        }),
      });
      const result = await readJson<{ product: Product }>(response, 'Could not save the replacement image.');
      setProducts((current) =>
        current.map((item) => (item.id === product.id ? result.product : item))
      );
      setFeedback({ message: `${product.name} image replaced in Cloudinary and MongoDB.`, isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not replace the product image.',
        isError: true,
      });
    } finally {
      setUploadingProductId(null);
    }
  };

  const assignProduct = async () => {
    if (!selectedCollection || !assignmentId) return;
    setAssigning(true);
    setFeedback(null);
    try {
      const response = await fetch(`/api/products/${encodeURIComponent(assignmentId)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collectionSlug: selectedCollection.slug }),
      });
      const result = await readJson<{ product: Product }>(response, 'Could not assign the product.');
      setProducts((current) =>
        current.map((item) => (item.id === assignmentId ? result.product : item))
      );
      setAssignmentId('');
      setFeedback({ message: `${result.product.name} added to ${selectedCollection.name}.`, isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not assign the product.',
        isError: true,
      });
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Wedding Collections"
        breadcrumbs={[
          { label: 'Dashboard', href: '/admin' },
          { label: 'Wedding Collections' },
        ]}
        actions={
          <button
            type="button"
            onClick={openNewCollection}
            className="inline-flex items-center gap-2 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] transition hover:bg-[#462214]"
          >
            <Plus className="h-4 w-4" />
            Add Occasion
          </button>
        }
      />

      {feedback && (
        <p
          role={feedback.isError ? 'alert' : 'status'}
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.isError
              ? 'border-[#E8C3BD] bg-[#FDE9E7] text-[#8B3027]'
              : 'border-[#C8DCCB] bg-[#EDF7EE] text-[#28633B]'
          }`}
        >
          {feedback.message}
        </p>
      )}
      {loadError && (
        <p role="alert" className="rounded-xl border border-[#E8C3BD] bg-[#FDE9E7] px-4 py-3 text-sm text-[#8B3027]">
          {loadError}
        </p>
      )}

      <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
        <section className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-sm">
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
            <input
              type="search"
              value={collectionSearch}
              onChange={(event) => setCollectionSearch(event.currentTarget.value)}
              placeholder="Search wedding occasions..."
              aria-label="Search wedding occasions"
              className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-9 pr-3 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
            />
          </div>
          {loading ? (
            <p className="flex items-center gap-2 py-4 text-sm text-[#7A5B4C]">
              <LoaderCircle className="h-4 w-4 animate-spin" /> Loading MongoDB occasions…
            </p>
          ) : filteredCollections.length === 0 ? (
            <p className="py-4 text-sm text-[#7A5B4C]">No wedding occasions found.</p>
          ) : (
            <div className="space-y-2">
              {filteredCollections.map((collection) => (
                <div
                  key={collection.id}
                  className={`flex items-center gap-2 rounded-xl border p-2 ${
                    selectedId === collection.id
                      ? 'border-[#9B7A3B] bg-[#FBF6EC]'
                      : 'border-[#EFE5DA] bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(collection.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <img
                      src={collection.image}
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[#3B2117]">
                        {collection.name}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[#7A5B4C]">
                        {products.filter(
                          (product) =>
                            product.collection === collection.slug ||
                            collection.productIds.includes(product.id)
                        ).length}{' '}
                        products · order {collection.displayOrder}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleCollection(collection)}
                    aria-label={`${collection.isActive ? 'Deactivate' : 'Activate'} ${collection.name}`}
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                      collection.isActive
                        ? 'bg-[#E8F4EA] text-[#28633B]'
                        : 'bg-[#FDE9E7] text-[#8B3027]'
                    }`}
                  >
                    {collection.isActive ? 'Active' : 'Inactive'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openCollectionEditor(collection)}
                    aria-label={`Edit ${collection.name}`}
                    className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] hover:bg-[#FAF4ED]"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="min-w-0 space-y-5">
          {selectedCollection ? (
            <>
              <div className="overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white shadow-sm">
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <img
                    src={selectedCollection.image}
                    alt={`${selectedCollection.name} cover`}
                    className="h-28 w-full rounded-xl object-cover sm:w-40"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9B7A3B]">
                      Occasion cover · MongoDB
                    </p>
                    <h2 className="mt-1 font-serif text-2xl text-[#3B2117]">
                      {selectedCollection.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm text-[#7A5B4C]">
                      {selectedCollection.subtitle || selectedCollection.description}
                    </p>
                    <p className="mt-2 break-all text-[10px] text-[#8C6D5E]">
                      {selectedCollection.cloudinaryPublicId || 'No Cloudinary public ID saved'}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openCollectionEditor(selectedCollection)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8C089] px-3 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]"
                    >
                      <Edit2 className="h-3.5 w-3.5" /> Edit occasion
                    </button>
                    <Link
                      href={`/collections/${encodeURIComponent(getWeddingImageFolderSlug(selectedCollection.slug))}`}
                      target="_blank"
                      className="rounded-lg bg-[#5A2E1B] px-3 py-2 text-xs font-semibold text-white hover:bg-[#462214]"
                    >
                      Preview page
                    </Link>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-sm">
                <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h2 className="font-serif text-xl text-[#3B2117]">
                      Products in {selectedCollection.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#7A5B4C]">
                      Filter by occasion, search products, update PKR price and stock, or replace a product image.
                    </p>
                  </div>
                  <div className="relative w-full lg:max-w-xs">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
                    <input
                      type="search"
                      value={productSearch}
                      onChange={(event) => setProductSearch(event.currentTarget.value)}
                      placeholder="Search name, SKU, or category..."
                      aria-label="Search products in this occasion"
                      className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2 pl-9 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mb-5 grid gap-2 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-3 sm:grid-cols-[minmax(0,1fr)_minmax(190px,1fr)_auto]">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#5A3E31]">
                      Add an existing catalog product
                    </label>
                    <input
                      type="search"
                      value={assignmentSearch}
                      onChange={(event) => setAssignmentSearch(event.currentTarget.value)}
                      placeholder="Search products to assign..."
                      className="w-full rounded-lg border border-[#E4D5C7] bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <select
                    value={assignmentId}
                    onChange={(event) => setAssignmentId(event.currentTarget.value)}
                    aria-label="Choose product to assign"
                    className="self-end rounded-lg border border-[#E4D5C7] bg-white px-3 py-2 text-xs"
                  >
                    <option value="">Choose product</option>
                    {assignableProducts.slice(0, 100).map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name} · {product.sku}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={!assignmentId || assigning}
                    onClick={() => void assignProduct()}
                    className="self-end rounded-lg bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                  >
                    {assigning ? 'Assigning…' : 'Assign'}
                  </button>
                </div>

                {occasionProducts.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-[#D8C9B6] p-8 text-center text-sm text-[#7A5B4C]">
                    No products match this occasion and search.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {occasionProducts.map((product) => {
                      const edits = productEdits[product.id] ?? {
                        price: String(product.price),
                        stock: String(product.stock),
                      };
                      return (
                        <article
                          key={product.id}
                          className="grid gap-3 rounded-xl border border-[#EFE5DA] p-3 lg:grid-cols-[76px_minmax(0,1fr)_110px_90px_auto]"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-[76px] w-[76px] rounded-lg object-cover"
                          />
                          <div className="min-w-0 self-center">
                            <h3 className="truncate text-sm font-semibold text-[#3B2117]">
                              {product.name}
                            </h3>
                            <p className="mt-1 text-[11px] text-[#7A5B4C]">
                              {product.sku} · {product.categoryLabel}
                            </p>
                            <p className="mt-1 text-[11px] text-[#7A5B4C]">
                              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                            </p>
                            <Link
                              href={`/admin/products/${encodeURIComponent(product.id)}/edit`}
                              className="mt-1 inline-block text-[11px] font-semibold text-[#8E6F36] underline underline-offset-2"
                            >
                              Edit full product details
                            </Link>
                          </div>
                          <label className="text-[10px] font-semibold text-[#7A5B4C]">
                            Price (PKR)
                            <input
                              type="number"
                              min={1}
                              step="1"
                              value={edits.price}
                              onChange={(event) =>
                                setProductEdits((current) => ({
                                  ...current,
                                  [product.id]: { ...edits, price: event.currentTarget.value },
                                }))
                              }
                              className="mt-1 w-full rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-2.5 py-2 text-xs text-[#3B2117]"
                            />
                          </label>
                          <label className="text-[10px] font-semibold text-[#7A5B4C]">
                            Stock
                            <input
                              type="number"
                              min={0}
                              step="1"
                              value={edits.stock}
                              onChange={(event) =>
                                setProductEdits((current) => ({
                                  ...current,
                                  [product.id]: { ...edits, stock: event.currentTarget.value },
                                }))
                              }
                              className="mt-1 w-full rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-2.5 py-2 text-xs text-[#3B2117]"
                            />
                          </label>
                          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                            <button
                              type="button"
                              onClick={() => void saveProductDetails(product)}
                              disabled={savingProductId === product.id}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8C089] px-3 py-2 text-[11px] font-semibold text-[#5A3E31] disabled:opacity-50"
                            >
                              {savingProductId === product.id ? (
                                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Save className="h-3.5 w-3.5" />
                              )}
                              Save
                            </button>
                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#5A2E1B] px-3 py-2 text-[11px] font-semibold text-white hover:bg-[#462214]">
                              {uploadingProductId === product.id ? (
                                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <ImagePlus className="h-3.5 w-3.5" />
                              )}
                              Replace image
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp,image/avif"
                                disabled={uploadingProductId === product.id}
                                onChange={(event) => {
                                  const file = event.currentTarget.files?.[0];
                                  event.currentTarget.value = '';
                                  if (file) void replaceProductImage(product, file);
                                }}
                                className="sr-only"
                              />
                            </label>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#D8C9B6] bg-white p-10 text-center">
              <h2 className="font-serif text-2xl text-[#3B2117]">No wedding occasion selected</h2>
              <p className="mt-2 text-sm text-[#7A5B4C]">
                Add an occasion or choose one from the MongoDB collection list.
              </p>
            </div>
          )}
        </section>
      </div>

      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#21150F]/55 p-4">
          <form
            onSubmit={(event) => void saveCollection(event)}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#EFE5DA] pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9B7A3B]">
                  MongoDB wedding occasion
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#3B2117]">
                  {editing ? `Edit ${editing.name}` : 'Add Wedding Occasion'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close occasion editor"
                className="rounded-lg p-2 text-[#7A5B4C] hover:bg-[#FAF4ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#5A3E31]">
                Occasion name
                <input
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(event) => {
                    const name = event.currentTarget.value;
                    setForm((current) => ({
                      ...current,
                      name,
                      ...(!editing && !slugEdited ? { slug: slugify(name) } : {}),
                    }));
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-sm"
                />
              </label>
              <label className="text-xs font-semibold text-[#5A3E31]">
                URL slug
                <input
                  required
                  maxLength={160}
                  value={form.slug}
                  disabled={Boolean(editing)}
                  onChange={(event) => {
                    setSlugEdited(true);
                    setForm((current) => ({ ...current, slug: slugify(event.currentTarget.value) }));
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-sm disabled:opacity-60"
                />
              </label>
              <label className="text-xs font-semibold text-[#5A3E31] sm:col-span-2">
                Short description
                <input
                  maxLength={220}
                  value={form.subtitle}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, subtitle: event.currentTarget.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-sm"
                />
              </label>
              <label className="text-xs font-semibold text-[#5A3E31] sm:col-span-2">
                Full description
                <textarea
                  rows={4}
                  maxLength={1000}
                  value={form.description}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, description: event.currentTarget.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-sm"
                />
              </label>
              <label className="text-xs font-semibold text-[#5A3E31]">
                Display order
                <input
                  required
                  type="number"
                  min={0}
                  max={999999}
                  value={form.displayOrder}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, displayOrder: event.currentTarget.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-sm"
                />
              </label>
              <label className="flex items-center justify-between rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-semibold text-[#5A3E31]">
                Active on storefront
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, isActive: event.currentTarget.checked }))
                  }
                  className="h-4 w-4 accent-[#5A2E1B]"
                />
              </label>

              <div className="space-y-2 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#5A3E31]">Occasion cover image</label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D8C089] px-3 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]">
                    <UploadCloud className="h-3.5 w-3.5" />
                    Upload to Cloudinary
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleCoverSelect}
                      className="sr-only"
                    />
                  </label>
                </div>
                {coverPreview ? (
                  <div className="overflow-hidden rounded-xl border border-[#EAE0D5] bg-[#FAF7F3]">
                    <img
                      src={coverPreview}
                      alt="Wedding occasion cover preview"
                      className="h-56 w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-[#D8C9B6] text-sm text-[#8C6D5E]">
                    Choose a cover image to preview.
                  </div>
                )}
                <p className="text-[10px] text-[#8C6D5E]">
                  Files are uploaded as image assets to the wedding occasion folder. The current cover remains in place until save succeeds.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-[#EFE5DA] pt-4">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-lg border border-[#E4D5C7] px-4 py-2.5 text-xs font-semibold text-[#5A3E31]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingCollection}
                className="inline-flex items-center gap-2 rounded-lg bg-[#5A2E1B] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
              >
                {savingCollection ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {editing ? 'Save occasion' : 'Create occasion'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

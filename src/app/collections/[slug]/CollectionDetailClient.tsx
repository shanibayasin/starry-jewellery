'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/product/ProductCard';
import { JEWELLERY_TYPE_OPTIONS } from '@/data/jewelleryTypes';
import { productBelongsToCollection } from '@/lib/productCollections';
import type { StoreCollection } from '@/services/collectionService';
import type { Product } from '@/types/store';

export default function CollectionDetailClient({
  slug,
  initialCollection,
  initialProducts,
}: {
  slug: string;
  initialCollection: StoreCollection;
  initialProducts: Product[];
}) {
  const {
    activeCollections,
    activeStoreCategories,
    publishedProducts,
    catalogLoading,
    catalogError,
  } = useStorefrontCms();
  const { addToCart } = useStore();
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc'>(
    'featured'
  );

  const collection = useMemo(
    () => activeCollections.find((c) => c.slug === slug) ?? initialCollection,
    [activeCollections, initialCollection, slug]
  );

  const collectionProducts = useMemo(() => {
    if (!collection) return [];
    const idSet = new Set(collection.productIds);
    const sourceProducts = publishedProducts.length > 0 ? publishedProducts : initialProducts;
    return sourceProducts.filter(
      (product) => idSet.has(product.id) || productBelongsToCollection(product, slug)
    );
  }, [collection, initialProducts, publishedProducts, slug]);
  const availableTypes = useMemo(() => {
    const assigned = new Set(
      collectionProducts.flatMap((product) => [
        ...(product.jewelleryTypes ?? []),
        product.category,
        ...(product.secondaryCategories ?? []),
      ])
    );
    const labels = new Map<string, string>([
      ...JEWELLERY_TYPE_OPTIONS.filter((type) => type.slug !== 'all').map(
        (type) => [type.slug, type.label] as const
      ),
      ...activeStoreCategories.map((category) => [category.slug, category.name] as const),
    ]);
    return [...assigned]
      .filter((slug) => slug !== 'womens-jewellery' && slug !== 'mens-jewellery')
      .map((slug) => ({
        slug,
        label:
          labels.get(slug) ??
          slug.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
      }));
  }, [collectionProducts, activeStoreCategories]);
  const products = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const filtered = collectionProducts.filter((product) => {
      if (
        searchTerm &&
        !`${product.name} ${product.categoryLabel} ${product.description} ${product.sku}`
          .toLowerCase()
          .includes(searchTerm)
      ) {
        return false;
      }
      if (
        selectedType !== 'all' &&
        product.category !== selectedType &&
        !product.secondaryCategories?.includes(selectedType) &&
        !product.jewelleryTypes?.includes(selectedType)
      ) {
        return false;
      }
      return true;
    });
    return [...filtered].sort((left, right) => {
      switch (sortBy) {
        case 'newest':
          return right.releaseOrder - left.releaseOrder;
        case 'price-asc':
          return left.pricePkr - right.pricePkr;
        case 'price-desc':
          return right.pricePkr - left.pricePkr;
        case 'featured':
        default:
          return Number(right.featured) - Number(left.featured) || right.salesRank - left.salesRank;
      }
    });
  }, [collectionProducts, query, selectedType, sortBy]);

  if (!collection) {
    return (
      <div className="bg-[#FFF8F1] min-h-screen px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Collection Not Found</h1>
        <p className="text-sm text-[#7A5B4C]">
          This curated capsule is currently inactive or unavailable.
        </p>
        <Link
          href="/collections"
          className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-sm font-semibold hover:bg-[#3B2117]"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <nav className="text-xs text-[#7A5B4C] flex items-center gap-2">
            <Link href="/" className="hover:text-[#3B2117]">
              Home
            </Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-[#3B2117]">
              Collections
            </Link>
            <span>/</span>
            <span className="text-[#3B2117] font-semibold">{collection.name}</span>
          </nav>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3B2117]">
            {collection.name}
          </h1>
          <p className="text-sm sm:text-base text-[#7A5B4C] max-w-2xl">
            {collection.description || collection.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {collectionProducts.length === 0 && catalogLoading && initialProducts.length === 0 ? (
          <p role="status" className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-12 text-center text-sm text-[#7A5B4C]">
            Loading {collection.name} jewellery…
          </p>
        ) : collectionProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-12 text-center space-y-3">
            {catalogError && initialProducts.length === 0 && (
              <p role="alert" className="text-sm text-[#8B3027]">
                The live product catalog could not be loaded: {catalogError}
              </p>
            )}
            <p className="font-serif text-2xl font-semibold text-[#3B2117]">
              No published items assigned to {collection.name} yet
            </p>
            <p className="text-sm text-[#7A5B4C]">
              Assign products to this collection inside Admin → Collections.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-xs font-semibold"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_auto]">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Search ${collection.name.toLowerCase()}...`}
                aria-label={`Search ${collection.name}`}
                className="h-11 rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-4 text-sm text-[#3B2117] focus:border-[#9A7138] focus:outline-none"
              />
              <select
                value={selectedType}
                onChange={(event) => setSelectedType(event.target.value)}
                aria-label="Filter by jewellery type"
                className="h-11 rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-sm text-[#3B2117]"
              >
                <option value="all">All jewellery types</option>
                {availableTypes.map((type) => (
                  <option key={type.slug} value={type.slug}>
                    {type.label}
                  </option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(
                    event.target.value as 'featured' | 'newest' | 'price-asc' | 'price-desc'
                  )
                }
                aria-label="Sort products"
                className="h-11 rounded-xl border border-[#EAD8C6] bg-[#FFFDF9] px-3 text-sm text-[#3B2117]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <p className="mb-4 text-xs text-[#7A5B4C]">{products.length} designs</p>
            {products.length === 0 ? (
              <p className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-10 text-center text-sm text-[#7A5B4C]">
                No products match these filters.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                  <article key={product.id} className="flex flex-col">
                    <ProductCard product={product} />
                    <div className="mt-2 space-y-2 px-0.5">
                      <p
                        className={`text-xs font-semibold ${
                          product.stock > 0 ? 'text-[#39704A]' : 'text-[#9B352B]'
                        }`}
                      >
                        {product.stock > 0 ? `${product.stock} in stock` : 'Currently out of stock'}
                      </p>
                      <p className="line-clamp-2 min-h-10 text-xs leading-5 text-[#6B5D53]">
                        {product.shortDescription || product.description}
                      </p>
                      <button
                        type="button"
                        disabled={product.stock <= 0}
                        onClick={() => addToCart(product)}
                        className="w-full rounded-full bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] transition-colors hover:bg-[#3B2117] disabled:cursor-not-allowed disabled:bg-[#9C8C80]"
                      >
                        {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

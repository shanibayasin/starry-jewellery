'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/product/ProductCard';
import type { StoreCollection } from '@/services/collectionService';

export default function CollectionDetailClient({
  slug,
  initialCollection,
}: {
  slug: string;
  initialCollection: StoreCollection;
}) {
  const { activeCollections, publishedProducts, catalogLoading } = useStorefrontCms();
  const { addToCart } = useStore();

  const collection = useMemo(
    () => activeCollections.find((c) => c.slug === slug) ?? initialCollection,
    [activeCollections, initialCollection, slug]
  );

  const products = useMemo(() => {
    if (!collection) return [];
    const idSet = new Set(collection.productIds);
    return publishedProducts.filter((p) => idSet.has(p.id) || p.collection === slug);
  }, [collection, publishedProducts, slug]);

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
        {products.length === 0 && catalogLoading ? (
          <p role="status" className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-12 text-center text-sm text-[#7A5B4C]">
            Loading {collection.name} jewellery…
          </p>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-12 text-center space-y-3">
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
      </div>
    </div>
  );
}

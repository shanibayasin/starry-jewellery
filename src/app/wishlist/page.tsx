'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types/store';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/api/products?scope=all&limit=100', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: { products?: Product[] }) => {
        if (active) setProducts(data.products ?? []);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const savedProducts = products.filter(
    (p) => wishlist.includes(p.id) || wishlist.includes(p.slug)
  );

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">
            Saved Favourites
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3B2117]">
            Your Wishlist ({savedProducts.length})
          </h1>
          <p className="text-sm text-[#7A5B4C]">
            Keep your favorite earrings, necklaces, rings, and bridal sets together in one place.
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[340px] bg-[#FFFDF9] border border-[#EAD8C6] animate-pulse rounded-2xl"
              />
            ))}
          </div>
        ) : savedProducts.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-12 text-center space-y-4 max-w-xl mx-auto">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#F1DFD0] flex items-center justify-center text-[#5A2E1B]">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
              Your wishlist is currently empty
            </h2>
            <p className="text-sm text-[#7A5B4C]">
              Tap the heart icon on any piece while browsing to save it for later consideration.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-sm font-semibold hover:bg-[#3B2117] transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

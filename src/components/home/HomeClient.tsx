'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { ProductCard } from '@/components/product/ProductCard';
import { ZarzaHero } from '@/components/home/ZarzaHero';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { PromoBanners } from '@/components/home/PromoBanners';
import { TestimonialsAndNewsletter } from '@/components/home/TestimonialsAndNewsletter';
import type { HomepageSectionKey } from '@/types/admin';
import type { CategoryInfo, Product, ReviewItem } from '@/types/store';

interface HomeClientProps {
  products: Product[];
  categories: CategoryInfo[];
  reviews: ReviewItem[];
}

export function HomeClient({ products, categories, reviews }: HomeClientProps) {
  const {
    hydrated,
    snapshot,
    publishedProducts,
    activeStoreCategories,
    approvedReviews,
    homepageConfig,
  } = useStorefrontCms();

  const sourceProducts = useMemo(() => {
    if (!hydrated || publishedProducts.length === 0) return products;
    // Respect admin's showOnHomepage toggle when present
    const homeEnabledIds = new Set(
      snapshot.products.filter((p) => p.showOnHomepage).map((p) => p.id)
    );
    const filtered = publishedProducts.filter((p) => homeEnabledIds.has(p.id));
    return filtered.length > 0 ? filtered : publishedProducts;
  }, [hydrated, publishedProducts, products, snapshot.products]);

  const sourceCategories =
    hydrated && activeStoreCategories.length > 0 ? activeStoreCategories : categories;

  const sourceReviews =
    hydrated && approvedReviews.length > 0 ? approvedReviews : reviews;

  const newArrivals = useMemo(() => {
    const arrivals = sourceProducts.filter((p) => p.isNewArrival);
    return (arrivals.length >= 5 ? arrivals : sourceProducts).slice(0, 5);
  }, [sourceProducts]);

  const bestSellers = useMemo(() => {
    const best = sourceProducts.filter((p) => p.isBestSeller || p.featured);
    return (best.length >= 5 ? best : sourceProducts.slice(5)).slice(0, 5);
  }, [sourceProducts]);

  const featuredProducts = useMemo(
    () => sourceProducts.filter((p) => p.featured).slice(0, 5),
    [sourceProducts]
  );

  const sectionOrder: HomepageSectionKey[] =
    homepageConfig.sectionOrder?.length > 0
      ? homepageConfig.sectionOrder
      : ['categories', 'newArrivals', 'promoBanners', 'bestSellers', 'testimonials'];

  const renderSection = (key: HomepageSectionKey) => {
    switch (key) {
      case 'categories':
        return <CategoryShowcase key="categories" categories={sourceCategories} />;

      case 'newArrivals':
        if (hydrated && !homepageConfig.showNewArrivals) return null;
        return (
          <section
            key="newArrivals"
            id="new-arrivals"
            aria-labelledby="new-arrivals-heading"
            className="py-8 lg:py-10"
          >
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative flex items-center justify-center mb-6">
                <h2
                  id="new-arrivals-heading"
                  className="font-serif text-[26px] sm:text-[32px] font-semibold text-[#3B2117] text-center"
                >
                  {homepageConfig.newArrivalsTitle || 'New Arrivals'}
                </h2>
                <Link
                  href="/shop?filter=new"
                  className="absolute right-0 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#5A2E1B] hover:text-[#3B2117] transition-colors whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
                {newArrivals.map((product) => (
                  <ProductCard key={product.id} product={product} showBadge />
                ))}
              </div>
            </div>
          </section>
        );

      case 'promoBanners':
        return <PromoBanners key="promoBanners" />;

      case 'bestSellers':
        if (hydrated && !homepageConfig.showBestSellers) return null;
        return (
          <section
            key="bestSellers"
            id="best-sellers"
            aria-labelledby="best-sellers-heading"
            className="py-8 lg:py-10"
          >
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative flex items-center justify-center gap-4 sm:gap-6 mb-6">
                <span
                  className="hidden sm:block h-[1px] flex-1 max-w-[180px] bg-[#DEC5AD]"
                  aria-hidden="true"
                />
                <h2
                  id="best-sellers-heading"
                  className="font-serif text-[26px] sm:text-[32px] font-semibold text-[#3B2117] text-center whitespace-nowrap"
                >
                  {homepageConfig.bestSellersTitle || 'Best Sellers'}
                </h2>
                <span
                  className="hidden sm:block h-[1px] flex-1 max-w-[180px] bg-[#DEC5AD]"
                  aria-hidden="true"
                />
                <Link
                  href="/shop?sort=popular"
                  className="sm:absolute sm:right-0 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#5A2E1B] hover:text-[#3B2117] transition-colors whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
                {bestSellers.map((product) => (
                  <ProductCard key={product.id} product={product} showBadge={false} />
                ))}
              </div>
            </div>
          </section>
        );

      case 'testimonials':
        return <TestimonialsAndNewsletter key="testimonials" reviews={sourceReviews} />;

      default:
        return null;
    }
  };

  return (
    <div className="bg-[#FFF8F1] text-[#3B2117]">
      {/* 3. Large Luxury Hero Banner */}
      <ZarzaHero />

      {/* Dynamic Admin-Ordered Homepage Sections */}
      {sectionOrder.map((sectionKey) => renderSection(sectionKey))}

      {/* Optional Featured Spotlight if toggled on by Admin */}
      {hydrated && homepageConfig.showFeaturedProducts && featuredProducts.length > 0 && (
        <section aria-labelledby="featured-spotlight-heading" className="py-8 lg:py-10">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative flex items-center justify-center mb-6">
              <h2
                id="featured-spotlight-heading"
                className="font-serif text-[26px] sm:text-[32px] font-semibold text-[#3B2117] text-center"
              >
                {homepageConfig.featuredProductsTitle || 'Featured Treasures'}
              </h2>
              <Link
                href="/shop"
                className="absolute right-0 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#5A2E1B] hover:text-[#3B2117] transition-colors whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} showBadge />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

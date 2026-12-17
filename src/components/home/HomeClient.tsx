'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { CMS_SYNC_EVENT } from '@/lib/storefrontSync';
import { ProductGridSection } from '@/components/home/ProductGridSection';
import { HomeFaqSection } from '@/components/home/HomeFaqSection';
import { StarryHero } from '@/components/home/StarryHero';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { PromoBanners } from '@/components/home/PromoBanners';
import { TestimonialsAndNewsletter } from '@/components/home/TestimonialsAndNewsletter';
import { WeddingOccasionsSlider } from '@/components/home/WeddingOccasionsSlider';
import type { HomepageSectionKey } from '@/types/admin';
import type { CategoryInfo, Product, ReviewItem } from '@/types/store';
import type { HeroSlide } from '@/types/heroSlide';
import type { SaleCampaign } from '@/types/saleCampaign';

interface HomeClientProps {
  products: Product[];
  categories: CategoryInfo[];
  categorySource: 'mongodb' | 'static';
  initialFeaturedProducts: Product[];
  initialHeroSlides: HeroSlide[];
  saleCampaign: SaleCampaign | null;
  reviews: ReviewItem[];
}

export function HomeClient({
  products,
  categories,
  categorySource,
  initialFeaturedProducts,
  initialHeroSlides,
  saleCampaign,
  reviews,
}: HomeClientProps) {
  const {
    hydrated,
    publishedProducts,
    mongoStoreCategories,
    homepageConfig,
  } = useStorefrontCms();
  const [featuredProducts, setFeaturedProducts] = useState(initialFeaturedProducts);
  const [featuredLoading, setFeaturedLoading] = useState(
    initialFeaturedProducts.length === 0
  );
  const [featuredError, setFeaturedError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let latestRequest = 0;
    const hasInitialFeaturedProducts = initialFeaturedProducts.length > 0;

    const refreshFeaturedProducts = async () => {
      const requestId = ++latestRequest;
      if (!hasInitialFeaturedProducts) setFeaturedLoading(true);

      try {
        const response = await fetch('/api/products?isFeatured=true&limit=20&page=1', {
          cache: 'no-store',
          credentials: 'same-origin',
        });
        const result = (await response.json()) as {
          products?: Product[];
          source?: 'mongodb' | 'static';
          error?: string;
        };
        if (!response.ok) {
          throw new Error(result.error || 'Featured products request failed.');
        }
        if (
          (result.source !== 'mongodb' && result.source !== 'static') ||
          !Array.isArray(result.products)
        ) {
          throw new Error('Featured products are not available from the product catalog.');
        }

        if (active && requestId === latestRequest) {
          setFeaturedProducts(
            result.products
              .filter((product) => product.isFeatured === true && product.isActive === true)
              .slice(0, 20)
          );
          setFeaturedError(null);
        }
      } catch (error) {
        if (active && requestId === latestRequest && !hasInitialFeaturedProducts) {
          console.error('Failed to load featured products.', error);
          setFeaturedProducts([]);
          setFeaturedError(
            error instanceof Error ? error.message : 'Could not load featured products.'
          );
        }
      } finally {
        if (active && requestId === latestRequest && !hasInitialFeaturedProducts) {
          setFeaturedLoading(false);
        }
      }
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') {
        void refreshFeaturedProducts();
      }
    };

    void refreshFeaturedProducts();
    window.addEventListener('focus', refreshWhenVisible);
    window.addEventListener('pageshow', refreshWhenVisible);
    window.addEventListener(CMS_SYNC_EVENT, refreshWhenVisible);
    document.addEventListener('visibilitychange', refreshWhenVisible);

    return () => {
      active = false;
      latestRequest += 1;
      window.removeEventListener('focus', refreshWhenVisible);
      window.removeEventListener('pageshow', refreshWhenVisible);
      window.removeEventListener(CMS_SYNC_EVENT, refreshWhenVisible);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [initialFeaturedProducts.length]);

  const sourceProducts = useMemo(() => {
    if (!hydrated || publishedProducts.length === 0) return products;
    const filtered = publishedProducts.filter((product) => product.showOnHomepage !== false);
    return filtered.length > 0 ? filtered : publishedProducts;
  }, [hydrated, publishedProducts, products]);

  const sourceCategories =
    mongoStoreCategories.length > 0
      ? mongoStoreCategories
      : categorySource === 'mongodb'
        ? categories
        : [];

  const newArrivals = useMemo(
    () => sourceProducts.filter((product) => product.isNewArrival).slice(0, 4),
    [sourceProducts]
  );

  const bestSellers = useMemo(() => {
    const newArrivalIds = new Set(newArrivals.map((product) => product.id));
    return sourceProducts
      .filter(
        (product) =>
          (product.isBestSeller || product.featured) && !newArrivalIds.has(product.id)
      )
      .slice(0, 4);
  }, [sourceProducts, newArrivals]);

  const featuredHomepageProducts = useMemo(() => {
    const alreadyShownIds = new Set(
      [...newArrivals, ...bestSellers].map((product) => product.id)
    );
    return featuredProducts
      .filter((product) => !alreadyShownIds.has(product.id))
      .slice(0, 4);
  }, [bestSellers, featuredProducts, newArrivals]);

  const sectionOrder: HomepageSectionKey[] =
    homepageConfig.sectionOrder?.length > 0
      ? homepageConfig.sectionOrder
      : ['categories', 'newArrivals', 'promoBanners', 'bestSellers', 'testimonials'];

  const renderSection = (key: HomepageSectionKey) => {
    switch (key) {
      case 'categories':
        return (
          <CategoryShowcase
            key="categories"
            categories={sourceCategories}
            categorySource={categorySource}
          />
        );

      case 'newArrivals':
        if (hydrated && !homepageConfig.showNewArrivals) return null;
        return (
          <ProductGridSection
            key="newArrivals"
            id="new-arrivals"
            heading={homepageConfig.newArrivalsTitle || 'New Arrivals'}
            viewAllHref="/shop?filter=new"
            products={newArrivals}
            showBadge
            presentation="newArrival"
            viewAllLabel="View all"
            variant="newArrivals"
          />
        );

      case 'promoBanners':
        return <PromoBanners key="promoBanners" saleCampaign={saleCampaign} />;

      case 'bestSellers':
        if (hydrated && !homepageConfig.showBestSellers) return null;
        return (
          <ProductGridSection
            key="bestSellers"
            id="discover-something-new"
            heading={homepageConfig.bestSellersTitle || 'Discover something new'}
            viewAllHref={homepageConfig.bestSellersLinkHref || '/shop?filter=new'}
            viewAllLabel={homepageConfig.bestSellersLinkText || 'Explore all arrivals'}
            products={bestSellers}
            showBadge={false}
            presentation="discover"
            variant="discover"
          />
        );

      case 'testimonials':
        return <TestimonialsAndNewsletter key="testimonials" reviews={reviews} />;

      default:
        return null;
    }
  };

  const renderFeaturedProducts = () => {
    const heading =
      homepageConfig.featuredProductsTitle &&
      homepageConfig.featuredProductsTitle !== 'Featured Products'
        ? homepageConfig.featuredProductsTitle
        : 'Featured Treasures';

    return (
      <div key="featuredProducts">
        {featuredLoading ? (
          <p className="rounded-xl border border-[#EAD8C6] bg-white px-5 py-8 text-center text-sm text-[#7A5B4C]">
            Loading featured products…
          </p>
        ) : featuredError ? (
          <p
            role="alert"
            className="rounded-xl border border-[#EAD8C6] bg-white px-5 py-8 text-center text-sm text-[#8B3027]"
          >
            Featured products could not be loaded. {featuredError}
          </p>
        ) : featuredHomepageProducts.length > 0 ? (
          <ProductGridSection
            id="featured-spotlight"
            heading={heading}
            viewAllHref="/featured-products"
            products={featuredHomepageProducts}
            showBadge
          />
        ) : (
          <p className="rounded-xl border border-[#EAD8C6] bg-white px-5 py-8 text-center text-sm text-[#7A5B4C]">
            Our featured collection is being curated. Please check back soon.
          </p>
        )}
      </div>
    );
  };

  const renderFeaturedProductsAndWeddingOccasions = () => (
    <>
      {renderFeaturedProducts()}
      <WeddingOccasionsSlider />
    </>
  );

  return (
    <div className="bg-[#FFF8F1] text-[#3B2117]">
      {renderSection('categories')}

      {/* 3. Large Luxury Hero Banner */}
      <StarryHero slides={initialHeroSlides} />

      {/* Dynamic Admin-Ordered Homepage Sections */}
      {sectionOrder
        .filter((sectionKey) => sectionKey !== 'categories')
        .map((sectionKey, index) => (
          <Fragment key={`${sectionKey}-${index}`}>
            {renderSection(sectionKey)}
            {sectionKey === 'newArrivals'
              ? renderFeaturedProductsAndWeddingOccasions()
              : null}
          </Fragment>
        ))}
      {!sectionOrder.includes('newArrivals') &&
        renderFeaturedProductsAndWeddingOccasions()}
      <HomeFaqSection />
    </div>
  );
}

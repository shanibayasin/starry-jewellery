'use client';

import { Fragment, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { ProductGridSection } from '@/components/home/ProductGridSection';
import { LazyHomeSection } from '@/components/home/LazyHomeSection';
import { ZarzaHero } from '@/components/home/StarryHero';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { PromoBanners } from '@/components/home/PromoBanners';
import type { AdminHomepageConfig, HomepageSectionKey } from '@/types/admin';
import type { CategoryInfo, Product, ReviewItem } from '@/types/store';
import type { SaleCampaign } from '@/types/saleCampaign';
import { getDiscountPercent } from '@/data/catalog';
import {
  hasReadyLiveHomepageCatalog,
  selectHomepageCatalogItems,
} from '@/lib/homepageCatalog';

const LoadingSection = () => (
  <div className="min-h-[240px] bg-[#FFF8F1]" aria-hidden="true" />
);

const TestimonialsAndNewsletter = dynamic(
  () =>
    import('@/components/home/TestimonialsAndNewsletter').then(
      (module) => module.TestimonialsAndNewsletter
    ),
  { ssr: false, loading: LoadingSection }
);
const JewelleryShowcaseBanner = dynamic(
  () =>
    import('@/components/blog/JewelleryShowcaseBanner').then(
      (module) => module.JewelleryShowcaseBanner
    ),
  { ssr: false, loading: LoadingSection }
);
const JewelryBlogSection = dynamic(
  () =>
    import('@/components/home/JewelryBlogSection').then(
      (module) => module.JewelryBlogSection
    ),
  { ssr: false, loading: LoadingSection }
);
const HomeFaqSection = dynamic(
  () =>
    import('@/components/home/HomeFaqSection').then(
      (module) => module.HomeFaqSection
    ),
  { ssr: false, loading: LoadingSection }
);

interface HomeClientProps {
  products: Product[];
  initialNewArrivals: Product[];
  categories: CategoryInfo[];
  categorySource: 'mongodb' | 'static';
  saleCampaign: SaleCampaign | null;
  reviews: ReviewItem[];
  homepageConfig: AdminHomepageConfig;
}

export function HomeClient({
  products,
  initialNewArrivals,
  categories,
  categorySource,
  saleCampaign,
  reviews,
  homepageConfig,
}: HomeClientProps) {
  const {
    hydrated,
    catalogLoading,
    catalogError,
    categoryDataLoaded,
    publishedProducts,
    newArrivalProducts,
    mongoStoreCategories,
  } = useStorefrontCms();

  const useLiveCatalog = hasReadyLiveHomepageCatalog({
    hydrated,
    catalogLoading,
    catalogError,
    categoryDataLoaded,
    activeCategoryCount: mongoStoreCategories.length,
  });

  const sourceProducts = useMemo(
    () =>
      selectHomepageCatalogItems(
        products,
        publishedProducts,
        useLiveCatalog
      ).filter((product) => product.showOnHomepage !== false),
    [useLiveCatalog, publishedProducts, products]
  );

  const sourceCategories = useLiveCatalog
    ? mongoStoreCategories
    : categorySource === 'mongodb'
      ? categories
      : [];

  const newArrivals = useMemo(
    () =>
      selectHomepageCatalogItems(
        initialNewArrivals,
        newArrivalProducts,
        useLiveCatalog
      )
        .filter((product) => product.showOnHomepage !== false)
        .slice(0, 4),
    [useLiveCatalog, initialNewArrivals, newArrivalProducts]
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

  const everydayFinds = useMemo(
    () =>
      sourceProducts
        .filter((product) => getDiscountPercent(product.pricePkr, product.oldPricePkr) !== null)
        .sort(
          (a, b) =>
            (getDiscountPercent(b.pricePkr, b.oldPricePkr) ?? 0) -
            (getDiscountPercent(a.pricePkr, a.oldPricePkr) ?? 0)
        ),
    [sourceProducts]
  );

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
            homepageConfig={homepageConfig}
          />
        );

      case 'newArrivals':
        if (!homepageConfig.showNewArrivals) return null;
        if (newArrivals.length === 0) return null;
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
        return (
          <PromoBanners
            key="promoBanners"
            saleCampaign={saleCampaign}
            homepageConfig={homepageConfig}
          />
        );

      case 'bestSellers':
        if (!homepageConfig.showBestSellers) return null;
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
        return (
          <LazyHomeSection key="testimonials" fallback={<LoadingSection />}>
            <TestimonialsAndNewsletter
              reviews={reviews}
              homepageConfig={homepageConfig}
            />
          </LazyHomeSection>
        );

      default:
        return null;
    }
  };

  const renderFeaturedProducts = () => {
    return (
      <ProductGridSection
        id="featured-spotlight"
        eyebrow="Sale"
        heading="Everyday finds. Better prices."
        viewAllHref="/sale"
        products={everydayFinds}
        showBadge
        presentation="editorialSale"
        variant="everydayFinds"
      />
    );
  };

  return (
    <div className="bg-[#FFF8F1] text-[#3B2117]">
      {/* Keep the hero above the category grid. */}
      <ZarzaHero />
      {renderSection('categories')}

      {/* Dynamic Admin-Ordered Homepage Sections */}
      {sectionOrder
        .filter((sectionKey) => sectionKey !== 'categories')
        .map((sectionKey, index) => (
          <Fragment key={`${sectionKey}-${index}`}>
            {renderSection(sectionKey)}
            {sectionKey === 'newArrivals'
              ? renderFeaturedProducts()
              : null}
          </Fragment>
        ))}
      {!sectionOrder.includes('newArrivals') &&
        renderFeaturedProducts()}
      <LazyHomeSection fallback={<LoadingSection />}>
        <JewelleryShowcaseBanner />
      </LazyHomeSection>
      <LazyHomeSection fallback={<LoadingSection />}>
        <JewelryBlogSection />
      </LazyHomeSection>
      <LazyHomeSection fallback={<LoadingSection />}>
        <HomeFaqSection />
      </LazyHomeSection>
    </div>
  );
}

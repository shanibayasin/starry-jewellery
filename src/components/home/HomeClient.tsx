'use client';

import { Fragment, useMemo } from 'react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { ProductGridSection } from '@/components/home/ProductGridSection';
import { HomeFaqSection } from '@/components/home/HomeFaqSection';
import { ZarzaHero } from '@/components/home/StarryHero';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { PromoBanners } from '@/components/home/PromoBanners';
import { TestimonialsAndNewsletter } from '@/components/home/TestimonialsAndNewsletter';
import { JewelryBlogSection } from '@/components/home/JewelryBlogSection';
import { JewelleryShowcaseBanner } from '@/components/blog/JewelleryShowcaseBanner';
import type { HomepageSectionKey } from '@/types/admin';
import type { CategoryInfo, Product, ReviewItem } from '@/types/store';
import type { HeroSlide } from '@/types/heroSlide';
import type { SaleCampaign } from '@/types/saleCampaign';
import { getDiscountPercent } from '@/data/catalog';
import { hasReadyLiveHomepageCatalog } from '@/lib/homepageCatalog';

interface HomeClientProps {
  products: Product[];
  initialNewArrivals: Product[];
  categories: CategoryInfo[];
  categorySource: 'mongodb' | 'static';
  initialHeroSlides: HeroSlide[];
  saleCampaign: SaleCampaign | null;
  reviews: ReviewItem[];
}

export function HomeClient({
  products,
  initialNewArrivals,
  categories,
  categorySource,
  initialHeroSlides,
  saleCampaign,
  reviews,
}: HomeClientProps) {
  const {
    hydrated,
    catalogLoading,
    catalogError,
    categoryDataLoaded,
    publishedProducts,
    newArrivalProducts,
    mongoStoreCategories,
    homepageConfig,
  } = useStorefrontCms();

  const useLiveCatalog = hasReadyLiveHomepageCatalog({
    hydrated,
    catalogLoading,
    catalogError,
    categoryDataLoaded,
    activeCategoryCount: mongoStoreCategories.length,
  });

  const sourceProducts = useMemo(() => {
    if (!useLiveCatalog) return products.filter((product) => product.showOnHomepage !== false);
    return publishedProducts.filter((product) => product.showOnHomepage !== false);
  }, [useLiveCatalog, publishedProducts, products]);

  const sourceCategories = useLiveCatalog
    ? mongoStoreCategories
    : categorySource === 'mongodb'
      ? categories
      : [];

  const newArrivals = useMemo(
    () =>
      (useLiveCatalog ? newArrivalProducts : initialNewArrivals)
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
          />
        );

      case 'newArrivals':
        if (hydrated && !homepageConfig.showNewArrivals) return null;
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
    return (
      <ProductGridSection
        id="featured-spotlight"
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
      <ZarzaHero homepageConfigOverride={homepageConfig} />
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
      <JewelleryShowcaseBanner onAction={(label) => window.location.assign(`/shop?search=${encodeURIComponent(label)}`)} />
      <JewelryBlogSection />
      <HomeFaqSection />
    </div>
  );
}

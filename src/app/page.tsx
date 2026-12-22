import type { Metadata } from 'next';
import { connectDB, isMongoConfigured } from '@/lib/db';
import {
  getActiveStorefrontJewelryCategorySlugs,
} from '@/lib/catalogRules';
import { isDisplayableReviewComment } from '@/lib/reviews';
import { ReviewModel } from '@/models/Review';
import { ProductModel } from '@/models/Product';
import { CategoryModel } from '@/models/Category';
import { listCategories } from '@/services/categoryService';
import { getCurrentSaleCampaign } from '@/services/saleCampaignService';
import { getHomepageCategorySettings } from '@/services/homepageCategorySettingsService';
import { getHomepagePromoBanners } from '@/services/homepagePromoBannerService';
import { listNewArrivals, listProducts } from '@/services/productService';
import { HomeClient } from '@/components/home/HomeClient';
import { createPageMetadata, SITE_DESCRIPTION } from '@/lib/seo';
import type { ReviewItem } from '@/types/store';
import type { SaleCampaign } from '@/types/saleCampaign';
import { INITIAL_HOMEPAGE_CONFIG } from '@/data/adminMockData';

export const revalidate = 30;

export const metadata: Metadata = createPageMetadata({
  title: 'starry Jewellery | Jewellery for every style',
  description: SITE_DESCRIPTION,
  path: '/',
});

async function listHomepageProducts() {
  const firstPage = await listProducts({ limit: 100, sort: 'featured', scope: 'general' });
  const remainingPages = await Promise.all(
    Array.from({ length: firstPage.totalPages - 1 }, (_, index) =>
      listProducts({
        limit: 100,
        page: index + 2,
        sort: 'featured',
        scope: 'general',
      })
    )
  );
  return [firstPage, ...remainingPages].flatMap((page) => page.products);
}

export default async function HomePage() {
  const homepageSettingsRequest = getHomepageCategorySettings().catch((error: unknown) => {
    console.error('Failed to load the homepage category settings.', error);
    return null;
  });
  const promoBannersRequest = getHomepagePromoBanners().catch((error: unknown) => {
    console.error('Failed to load the homepage promo banners.', error);
    return null;
  });
  const saleCampaignRequest: Promise<SaleCampaign | null> = getCurrentSaleCampaign().catch(
    (error: unknown) => {
      console.error('Failed to load the homepage sale campaign.', error);
      return null;
    }
  );
  const [
    products,
    { products: newArrivals },
    { categories, source: categorySource },
    saleCampaign,
    homepageSettings,
    promoBanners,
  ] = await Promise.all([
    listHomepageProducts(),
    listNewArrivals({ limit: 4, scope: 'general' }),
    listCategories({ scope: 'general' }),
    saleCampaignRequest,
    homepageSettingsRequest,
    promoBannersRequest,
  ]);

  const homepageConfig = {
    ...INITIAL_HOMEPAGE_CONFIG,
    ...(homepageSettings ?? {}),
    promoBanners: promoBanners ?? INITIAL_HOMEPAGE_CONFIG.promoBanners,
  };

  let reviews: ReviewItem[] = [];
  if (isMongoConfigured()) {
    try {
      await connectDB();
      const [womenCategorySlugs, menCategorySlugs] = await Promise.all([
        getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Women']),
        getActiveStorefrontJewelryCategorySlugs(CategoryModel, ['Men']),
      ]);
      const eligibleProductIds = await ProductModel.distinct('_id', {
        isActive: true,
        $or: [
          { gender: { $in: ['Women', 'Girls'] }, categorySlug: { $in: womenCategorySlugs } },
          { gender: 'Men', categorySlug: { $in: menCategorySlugs } },
          {
            gender: 'Unisex',
            categorySlug: { $in: [...womenCategorySlugs, ...menCategorySlugs] },
          },
        ],
      });
      const docs = await ReviewModel.find({
        isApproved: true,
        product: { $in: eligibleProductIds },
      })
        .sort({ createdAt: -1 })
        .lean();
      reviews = docs
        .filter((review) => isDisplayableReviewComment(review.comment))
        .slice(0, 4)
        .map((d) => ({
          id: String(d._id),
          productId: String(d.product),
          customerName: d.customerName,
          city: d.city,
          purchasedItem: d.productName,
          rating: d.rating,
          quote: d.comment,
          date: new Date(d.createdAt).toLocaleDateString('en-PK', {
            year: 'numeric',
            month: 'long',
          }),
        }));
    } catch (error) {
      console.error('Failed to load approved homepage reviews from MongoDB.', error);
    }
  }

  return (
    <HomeClient
      products={products}
      initialNewArrivals={newArrivals}
      categories={categories}
      categorySource={categorySource}
      saleCampaign={saleCampaign}
      reviews={reviews}
      homepageConfig={homepageConfig}
    />
  );
}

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
import { listHeroSlides } from '@/services/heroSlideService';
import { getCurrentSaleCampaign } from '@/services/saleCampaignService';
import { listNewArrivals, listProducts } from '@/services/productService';
import { HomeClient } from '@/components/home/HomeClient';
import { createPageMetadata, SITE_DESCRIPTION } from '@/lib/seo';
import type { ReviewItem } from '@/types/store';
import type { HeroSlide } from '@/types/heroSlide';
import type { SaleCampaign } from '@/types/saleCampaign';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = createPageMetadata({
  title: 'starry Jewellery | Jewellery for every style',
  description: SITE_DESCRIPTION,
  path: '/',
});

export default async function HomePage() {
  const heroSlidesRequest: Promise<HeroSlide[] | null> = listHeroSlides(true).catch((error: unknown) => {
    console.error('Failed to load homepage hero slides.', error);
    return null;
  });
  const saleCampaignRequest: Promise<SaleCampaign | null> = getCurrentSaleCampaign().catch(
    (error: unknown) => {
      console.error('Failed to load the homepage sale campaign.', error);
      return null;
    }
  );
  const [
    { products },
    { products: newArrivals },
    { categories, source: categorySource },
    heroSlidesResult,
    saleCampaign,
  ] = await Promise.all([
    listProducts({ limit: 50, sort: 'featured', scope: 'general' }),
    listNewArrivals({ limit: 4, scope: 'general' }),
    listCategories({ scope: 'general' }),
    heroSlidesRequest,
    saleCampaignRequest,
  ]);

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
      initialHeroSlides={heroSlidesResult ?? []}
      saleCampaign={saleCampaign}
      reviews={reviews}
    />
  );
}

import { CUSTOMER_REVIEWS, getDiscountPercent } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import {
  getActiveWomensJewelryCategorySlugs,
  STOREFRONT_JEWELRY_GENDERS,
} from '@/lib/catalogRules';
import { ReviewModel } from '@/models/Review';
import { ProductModel } from '@/models/Product';
import { CategoryModel } from '@/models/Category';
import { listCategories } from '@/services/categoryService';
import { listProducts } from '@/services/productService';
import { HomeClient } from '@/components/home/HomeClient';
import type { ReviewItem } from '@/types/store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [{ products }, { categories }, saleProducts, featuredProducts] = await Promise.all([
    listProducts({ limit: 50, sort: 'featured' }),
    listCategories(),
    listProducts({ discount: 'discounted', sort: 'discount-desc', limit: 1 }),
    listProducts({ isFeatured: true, limit: 20, page: 1, sort: 'featured' }),
  ]);
  const maxDiscountPercent =
    saleProducts.source === 'mongodb' && saleProducts.products[0]
      ? getDiscountPercent(
          saleProducts.products[0].pricePkr,
          saleProducts.products[0].oldPricePkr
        ) ?? 0
      : 0;

  let reviews: ReviewItem[] = CUSTOMER_REVIEWS;
  if (isMongoConfigured()) {
    try {
      await connectDB();
      const activeCategorySlugs = await getActiveWomensJewelryCategorySlugs(CategoryModel);
      const eligibleProductIds = await ProductModel.distinct('_id', {
        isActive: true,
        gender: { $in: [...STOREFRONT_JEWELRY_GENDERS] },
        categorySlug: { $in: activeCategorySlugs },
      });
      const docs = await ReviewModel.find({
        isApproved: true,
        product: { $in: eligibleProductIds },
      })
        .sort({ createdAt: -1 })
        .limit(4)
        .lean();
      if (docs.length > 0) {
        reviews = docs.map((d) => ({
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
      }
    } catch {
      // Fallback to static reviews if DB query fails
    }
  }

  return (
    <HomeClient
      products={products}
      categories={categories}
      initialFeaturedProducts={featuredProducts.products}
      reviews={reviews}
      maxDiscountPercent={maxDiscountPercent}
    />
  );
}

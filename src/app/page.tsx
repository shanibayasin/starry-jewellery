import { CUSTOMER_REVIEWS } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { getActiveWomensJewelryCategorySlugs } from '@/lib/catalogRules';
import { ReviewModel } from '@/models/Review';
import { ProductModel } from '@/models/Product';
import { CategoryModel } from '@/models/Category';
import { listCategories } from '@/services/categoryService';
import { listProducts } from '@/services/productService';
import { HomeClient } from '@/components/home/HomeClient';
import type { ReviewItem } from '@/types/store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [{ products }, { products: featuredProducts }, { categories }] = await Promise.all([
    listProducts({ limit: 50, sort: 'featured' }),
    listProducts({ isFeatured: true, limit: 8, sort: 'featured' }),
    listCategories(),
  ]);

  let reviews: ReviewItem[] = CUSTOMER_REVIEWS;
  if (isMongoConfigured()) {
    try {
      await connectDB();
      const activeCategorySlugs = await getActiveWomensJewelryCategorySlugs(CategoryModel);
      const eligibleProductIds = await ProductModel.distinct('_id', {
        isActive: true,
        gender: 'Women',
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
      featuredProducts={featuredProducts}
      categories={categories}
      reviews={reviews}
    />
  );
}

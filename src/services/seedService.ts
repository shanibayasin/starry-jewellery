import { CATEGORIES, CUSTOMER_REVIEWS, PRODUCTS } from '@/data/catalog';
import { connectDB } from '@/lib/db';
import { CategoryModel } from '@/models/Category';
import { CouponModel } from '@/models/Coupon';
import { ProductModel } from '@/models/Product';
import { ReviewModel } from '@/models/Review';
import { normalizeStaticProduct } from './productService';

export async function seedCatalogToMongo(): Promise<{
  categoriesSeeded: number;
  productsSeeded: number;
  reviewsSeeded: number;
  couponsSeeded: number;
}> {
  await connectDB();

  let categoriesSeeded = 0;
  let productsSeeded = 0;
  let reviewsSeeded = 0;
  let couponsSeeded = 0;

  // 1. Ensure all 14 categories exist
  const slugToCategoryId = new Map<string, string>();
  for (const cat of CATEGORIES) {
    let existing = await CategoryModel.findOne({ slug: cat.slug });
    if (!existing) {
      existing = await CategoryModel.create({
        name: cat.name,
        slug: cat.slug,
        tagline: cat.tagline,
        audience: cat.audience,
        image: cat.image,
        imagePosition: cat.imagePosition || 'center center',
        parentCategorySlug: cat.parentCategory?.slug || null,
        isActive: true,
      });
      categoriesSeeded++;
    }
    slugToCategoryId.set(cat.slug, String(existing._id));
  }

  // 2. Ensure catalog products exist if missing
  const slugToProduct = new Map<string, { id: string; name: string }>();
  for (const raw of PRODUCTS) {
    const p = normalizeStaticProduct(raw);
    let existing = await ProductModel.findOne({ slug: p.slug });
    if (!existing) {
      const catId = slugToCategoryId.get(p.category);
      if (!catId) continue;

      existing = await ProductModel.create({
        name: p.name,
        slug: p.slug,
        description: p.description,
        shortDescription: p.shortDescription,
        category: catId,
        categorySlug: p.category,
        categoryLabel: p.categoryLabel,
        secondaryCategories: p.secondaryCategories || [],
        collectionSlug: p.collection,
        gender: p.gender,
        productType: p.productType,
        price: p.price,
        discountPrice: p.discountPrice,
        images: p.images,
        imagePosition: p.imagePosition || 'center center',
        sku: p.sku,
        stock: p.stock,
        material: p.material,
        weight: p.weight,
        purityOptions: p.purityOptions,
        sizeOptions: p.sizeOptions,
        craftsmanshipNotes: p.craftsmanshipNotes,
        rating: p.rating,
        reviewCount: p.reviewCount,
        salesRank: p.salesRank,
        featured: Boolean(p.isBestSeller || p.featured),
        isNewArrival: Boolean(p.isNewArrival),
        isActive: true,
        tag: p.tag || '',
      });
      productsSeeded++;
    }
    slugToProduct.set(p.slug, { id: String(existing._id), name: existing.name });
  }

  // 3. Seed sample reviews if none exist
  const reviewCount = await ReviewModel.estimatedDocumentCount();
  if (reviewCount === 0) {
    const productByName = new Map<string, { id: string; name: string }>();
    for (const val of slugToProduct.values()) {
      productByName.set(val.name, val);
    }

    for (const rev of CUSTOMER_REVIEWS) {
      const matched =
        productByName.get(rev.purchasedItem) || slugToProduct.values().next().value;
      if (!matched) continue;

      await ReviewModel.create({
        product: matched.id,
        productName: rev.purchasedItem,
        customerName: rev.customerName,
        city: rev.city,
        rating: rev.rating,
        comment: rev.quote,
        isApproved: true,
      });
      reviewsSeeded++;
    }
  }

  // 4. Seed welcome coupon if none exist
  const couponCount = await CouponModel.estimatedDocumentCount();
  if (couponCount === 0) {
    await CouponModel.create({
      code: 'LUXEORA10',
      description: '10% Festive Privilege on orders above PKR 25,000',
      discountType: 'percentage',
      discountValue: 10,
      minOrderAmount: 25000,
      maxUses: 500,
      isActive: true,
    });
    couponsSeeded++;
  }

  return {
    categoriesSeeded,
    productsSeeded,
    reviewsSeeded,
    couponsSeeded,
  };
}

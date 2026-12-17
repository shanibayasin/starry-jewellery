import { CUSTOMER_REVIEWS, PRODUCTS } from '@/data/catalog';
import { connectDB } from '@/lib/db';
import { CategoryModel } from '@/models/Category';
import { CouponModel } from '@/models/Coupon';
import { ProductModel } from '@/models/Product';
import { ReviewModel } from '@/models/Review';
import { normalizeStaticProduct } from './productService';

export async function seedCatalogToMongo(): Promise<{
  categoriesSeeded: number;
  productsSeeded: number;
  productsSkippedImageCollisions: number;
  reviewsSeeded: number;
  couponsSeeded: number;
}> {
  await connectDB();

  let categoriesSeeded = 0;
  let productsSeeded = 0;
  let productsSkippedImageCollisions = 0;
  let reviewsSeeded = 0;
  let couponsSeeded = 0;

  // 1. Use only admin-managed categories already stored in MongoDB.
  const slugToCategory = new Map<string, { id: string; isActive: boolean }>();
  const categories = await CategoryModel.find({}).select('slug isActive').lean();
  for (const category of categories) {
    slugToCategory.set(category.slug, {
      id: String(category._id),
      isActive: category.isActive === true,
    });
  }

  // 2. Ensure catalog products exist if missing
  const slugToProduct = new Map<string, { id: string; name: string }>();
  const existingProducts = await ProductModel.find({}).select('images').lean();
  const usedImageUrls = new Set(
    existingProducts.flatMap((product) =>
      Array.isArray(product.images)
        ? product.images.filter((image): image is string => typeof image === 'string')
        : []
    )
  );
  for (const raw of PRODUCTS) {
    const p = normalizeStaticProduct(raw);
    let existing = await ProductModel.findOne({ slug: p.slug });
    if (!existing) {
      const category = slugToCategory.get(p.category);
      if (!category) continue;
      const images = [...new Set(p.images)].filter((image) => !usedImageUrls.has(image));
      if (images.length === 0) {
        productsSkippedImageCollisions++;
        continue;
      }

      existing = await ProductModel.create({
        name: p.name,
        slug: p.slug,
        description: p.description,
        shortDescription: p.shortDescription,
        category: category.id,
        categorySlug: p.category,
        categoryLabel: p.categoryLabel,
        secondaryCategories: p.secondaryCategories || [],
        collectionSlug: p.collection,
        gender: p.gender,
        productType: p.productType,
        price: p.price,
        discountPrice: p.discountPrice,
        images,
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
        isActive: category.isActive,
        tag: p.tag || '',
      });
      for (const image of images) usedImageUrls.add(image);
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
      code: 'STARRY10',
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
    productsSkippedImageCollisions,
    reviewsSeeded,
    couponsSeeded,
  };
}

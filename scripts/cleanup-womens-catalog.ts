import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

import { connectDB } from '../src/lib/db';
import { isWomensJewelryProduct, WOMENS_JEWELRY_CATEGORY_SLUGS } from '../src/lib/catalogRules';
import { CategoryModel } from '../src/models/Category';
import { ProductModel } from '../src/models/Product';

const expected = {
  totalCategories: 70,
  totalProducts: 347,
  approvedCategories: 49,
  eligibleProducts: 240,
};

const approvedSlugs = new Set<string>(WOMENS_JEWELRY_CATEGORY_SLUGS);

function isEligibleProduct(product: {
  gender?: string;
  categorySlug?: string;
  category?: unknown;
}, categoryIdsBySlug: Map<string, string>): boolean {
  if (!isWomensJewelryProduct(product.gender, product.categorySlug)) return false;
  const linkedCategoryId = categoryIdsBySlug.get(product.categorySlug ?? '');
  return Boolean(linkedCategoryId && String(product.category) === linkedCategoryId);
}

function errorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message
    .replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    .replace(/\b(password|passwd|secret|token|api[_-]?key)\s*[=:]\s*[^\s,;]+/gi, '$1=[redacted]');
}

async function main() {
  const apply = process.argv.includes('--apply');
  await connectDB();

  const [categories, products, totalCategories, totalProducts] = await Promise.all([
    CategoryModel.find({})
      .select('_id slug audience isActive')
      .lean(),
    ProductModel.find({})
      .select('_id name gender category categorySlug isActive')
      .lean(),
    CategoryModel.countDocuments(),
    ProductModel.countDocuments(),
  ]);

  const categoryIdsBySlug = new Map(
    categories
      .filter((category) => approvedSlugs.has(category.slug))
      .map((category) => [category.slug, String(category._id)])
  );
  const approvedCategories = categories.filter((category) => approvedSlugs.has(category.slug));
  const eligibleProducts = products.filter((product) =>
    isEligibleProduct(product, categoryIdsBySlug)
  );
  const counts = {
    totalCategories,
    totalProducts,
    approvedCategories: approvedCategories.length,
    eligibleProducts: eligibleProducts.length,
    activeApprovedCategories: categories.filter(
      (category) =>
        approvedSlugs.has(category.slug) &&
        category.audience === 'Women' &&
        category.isActive === true
    ).length,
    activeEligibleProducts: eligibleProducts.filter((product) => product.isActive === true).length,
    activeUnrelatedCategories: categories.filter(
      (category) => !approvedSlugs.has(category.slug) && category.isActive !== false
    ).length,
    activeUnrelatedProducts: products.filter(
      (product) => !isEligibleProduct(product, categoryIdsBySlug) && product.isActive !== false
    ).length,
  };

  console.log(JSON.stringify({ mode: apply ? 'apply' : 'audit', counts }, null, 2));

  if (!apply) return;

  const baselineMatches =
    totalCategories === expected.totalCategories &&
    totalProducts === expected.totalProducts &&
    approvedCategories.length === expected.approvedCategories &&
    eligibleProducts.length === expected.eligibleProducts;
  const eligibleProductsAreUnchanged =
    eligibleProducts.every((product) => product.isActive === true) &&
    counts.activeEligibleProducts === expected.eligibleProducts;

  if (!baselineMatches || !eligibleProductsAreUnchanged) {
    const invalidEligibleProducts = eligibleProducts
      .filter((product) => product.isActive !== true)
      .map((product) => ({ id: String(product._id), name: product.name }));
    throw new Error(
      `Preflight refused to write. Expected baseline ${JSON.stringify(expected)}; actual ${JSON.stringify({
        totalCategories,
        totalProducts,
        approvedCategories: approvedCategories.length,
        eligibleProducts: eligibleProducts.length,
        activeEligibleProducts: counts.activeEligibleProducts,
      })}. Products needing manual review: ${JSON.stringify(invalidEligibleProducts)}`
    );
  }

  const categoryOps = categories.map((category) => {
    const approved = approvedSlugs.has(category.slug);
    return {
      updateOne: {
        filter: { _id: category._id, slug: category.slug },
        update: {
          $set: approved
            ? { audience: 'Women', isActive: true }
            : { isActive: false },
        },
      },
    };
  });
  const unrelatedProducts = products.filter(
    (product) => !isEligibleProduct(product, categoryIdsBySlug)
  );
  const productOps = unrelatedProducts.map((product) => ({
    updateOne: {
      filter: {
        _id: product._id,
        gender: product.gender,
        category: product.category,
        categorySlug: product.categorySlug,
        isActive: { $ne: false },
      },
      update: { $set: { isActive: false } },
    },
  }));

  const [categoryResult, productResult] = await Promise.all([
    categoryOps.length ? CategoryModel.bulkWrite(categoryOps, { timestamps: false }) : null,
    productOps.length ? ProductModel.bulkWrite(productOps, { timestamps: false }) : null,
  ]);

  const [verifiedCategories, verifiedProducts] = await Promise.all([
    CategoryModel.find({}).select('slug audience isActive').lean(),
    ProductModel.find({})
      .select('name gender category categorySlug isActive')
      .lean(),
  ]);
  const verifiedCounts = {
    totalCategories: verifiedCategories.length,
    totalProducts: verifiedProducts.length,
    activeApprovedJewelryCategories: verifiedCategories.filter(
      (category) =>
        approvedSlugs.has(category.slug) &&
        category.audience === 'Women' &&
        category.isActive === true
    ).length,
    activeWomensJewelryProducts: verifiedProducts.filter(
      (product) =>
        product.isActive === true &&
        isEligibleProduct(product, categoryIdsBySlug)
    ).length,
    activeUnrelatedCategories: verifiedCategories.filter(
      (category) => !approvedSlugs.has(category.slug) && category.isActive !== false
    ).length,
    activeUnrelatedProducts: verifiedProducts.filter(
      (product) =>
        product.isActive !== false &&
        !isEligibleProduct(product, categoryIdsBySlug)
    ).length,
  };
  const expectedFinal = {
    totalCategories: 70,
    totalProducts: 347,
    activeApprovedJewelryCategories: 49,
    activeWomensJewelryProducts: 240,
    activeUnrelatedCategories: 0,
    activeUnrelatedProducts: 0,
  };

  console.log(
    JSON.stringify(
      {
        modifiedCategoryRecords: categoryResult?.modifiedCount ?? 0,
        deactivatedProductRecords: productResult?.modifiedCount ?? 0,
        verifiedCounts,
        expectedFinal,
      },
      null,
      2
    )
  );

  if (Object.keys(expectedFinal).some(
    (key) => verifiedCounts[key as keyof typeof verifiedCounts] !== expectedFinal[key as keyof typeof expectedFinal]
  )) {
    const review = verifiedProducts
      .filter(
        (product) =>
          product.isActive !== false &&
          !isEligibleProduct(product, categoryIdsBySlug)
      )
      .map((product) => ({ name: product.name, gender: product.gender, categorySlug: product.categorySlug }));
    throw new Error(`MongoDB verification failed. Manual review products: ${JSON.stringify(review)}`);
  }
}

main()
  .catch((error: unknown) => {
    console.error(`Catalog cleanup failed: ${errorMessage(error)}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    const mongoose = await import('mongoose');
    await mongoose.default.disconnect();
  });

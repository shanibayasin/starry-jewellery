import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import {
  isCategoryAudienceCompatible,
  isStorefrontJewelryProduct,
} from '../src/lib/catalogRules';
import { CategoryModel } from '../src/models/Category';
import { ProductModel } from '../src/models/Product';

dotenv.config({ path: '.env.local' });

function errorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message
    .replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    .replace(/\b(password|passwd|secret|token|api[_-]?key)\s*[=:]\s*[^\s,;]+/gi, '$1=[redacted]');
}

async function main() {
  await connectDB();
  const [categories, products] = await Promise.all([
    CategoryModel.find({}).select('slug audience isActive').lean(),
    ProductModel.find({}).select('gender categorySlug isActive').lean(),
  ]);
  const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));
  const storefrontProducts = products.filter((product) => {
    const category = categoryBySlug.get(product.categorySlug);
    if (!category || category.isActive !== true) return false;
    return (
      isCategoryAudienceCompatible(product.gender, category.audience) &&
      isStorefrontJewelryProduct(
        product.gender,
        product.categorySlug,
        new Set([product.categorySlug])
      )
    );
  });

  console.log(
    JSON.stringify(
      {
        mode: 'audit-only',
        writesEnabled: false,
        categories: {
          total: categories.length,
          activeWomen: categories.filter(
            (category) => category.isActive && category.audience === 'Women'
          ).length,
          activeMen: categories.filter(
            (category) => category.isActive && category.audience === 'Men'
          ).length,
        },
        products: {
          total: products.length,
          active: products.filter((product) => product.isActive).length,
          storefrontEligible: storefrontProducts.length,
          activeOutsideEligibleCategories: products.filter(
            (product) =>
              product.isActive &&
              !storefrontProducts.includes(product)
          ).length,
        },
      },
      null,
      2
    )
  );
}

void main()
  .catch((error: unknown) => {
    console.error(`Catalog audit failed: ${errorMessage(error)}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { extractCloudinaryPublicId } from '../src/lib/cloudinaryImage';
import { connectDB } from '../src/lib/db';
import { slugify } from '../src/lib/validators';
import { CategoryModel } from '../src/models/Category';
import { ProductModel } from '../src/models/Product';
import { normalizeCategorySortOrder } from '../src/services/categoryService';

dotenv.config({ path: '.env.local' });

const categorySeeds = [
  {
    name: 'Bridal Sets',
    slug: 'bridal-sets',
    legacySlugs: ['bridal-jewelry-sets'],
    imageSourceSlugs: ['bridal-sets', 'bridal-jewelry-sets', 'jewelry-sets'],
    description: 'Complete bridal jewellery sets for treasured celebrations.',
  },
  {
    name: 'Earrings',
    slug: 'earrings',
    imageSourceSlugs: ['earrings', 'bridal-earrings', 'jhumkas'],
    description: 'Earrings for everyday elegance and special occasions.',
  },
  {
    name: 'Necklaces',
    slug: 'necklaces',
    imageSourceSlugs: ['necklaces', 'bridal-necklaces', 'choker-necklaces', 'pendant-necklaces'],
    description: 'Statement and everyday necklaces for every occasion.',
  },
  {
    name: 'Chains',
    slug: 'chains',
    imageSourceSlugs: ['chains', 'chain-necklaces'],
    description: 'Classic chains designed for versatile everyday styling.',
  },
  {
    name: 'Rings',
    slug: 'rings',
    imageSourceSlugs: ['rings', 'engagement-rings', 'solitaire-rings'],
    description: 'Rings made for meaningful moments and everyday wear.',
  },
  {
    name: 'Bangles',
    slug: 'bangles',
    imageSourceSlugs: ['bangles', 'gold-plated-bangles', 'bridal-bangles'],
    description: 'Traditional and modern bangles for every celebration.',
  },
  {
    name: 'Bracelets',
    slug: 'bracelets',
    imageSourceSlugs: ['bracelets', 'chain-bracelets', 'pearl-bracelets'],
    description: 'Elegant bracelets for everyday wear and special occasions.',
  },
  {
    name: 'Tennis Bracelets',
    slug: 'tennis-bracelets',
    imageSourceSlugs: ['tennis-bracelets'],
    description: 'Classic tennis bracelets with a refined, sparkling finish.',
  },
  {
    name: 'Anklets (Payal)',
    slug: 'anklets-payal',
    legacySlugs: ['anklets'],
    imageSourceSlugs: ['anklets'],
    description: 'Graceful anklets and payals for festive and everyday wear.',
  },
  {
    name: 'Matha Patti',
    slug: 'matha-patti',
    imageSourceSlugs: ['matha-patti', 'maang-tikka'],
    description: 'Traditional matha patti jewellery for bridal styling.',
  },
] as const;

async function findSeedImage(sourceSlugs: readonly string[], usedImages: Set<string>) {
  const products = await ProductModel.find({
    isActive: true,
    categorySlug: { $in: [...sourceSlugs] },
  })
    .select('images')
    .sort({ createdAt: 1, _id: 1 })
    .lean();
  for (const product of products) {
    const image = (product.images ?? []).find(
      (candidate) =>
        candidate.startsWith('https://res.cloudinary.com/') &&
        !usedImages.has(extractCloudinaryPublicId(candidate) || candidate)
    );
    if (image) return image;
  }
  return null;
}

async function main() {
  await connectDB();

  const usedImages = new Set<string>();
  const seedsWithImages: Array<
    (typeof categorySeeds)[number] & { image: string; sortOrder: number }
  > = [];
  for (const [index, seed] of categorySeeds.entries()) {
    if (slugify(seed.name) !== seed.slug) {
      throw new Error(`Seed slug "${seed.slug}" must be generated from "${seed.name}".`);
    }
    const image = await findSeedImage(seed.imageSourceSlugs, usedImages);
    if (!image) {
      throw new Error(
        `No unique Cloudinary product image is available for "${seed.name}". Add an active product image in its category and rerun the seed.`
      );
    }
    usedImages.add(extractCloudinaryPublicId(image) || image);
    seedsWithImages.push({ ...seed, image, sortOrder: index + 1 });
  }

  let created = 0;
  let updated = 0;
  const categoryIds = new Map<string, mongoose.Types.ObjectId>();

  for (const seed of seedsWithImages) {
    const lookupSlugs = [
      seed.slug,
      ...('legacySlugs' in seed ? seed.legacySlugs ?? [] : []),
    ];
    const slugMatches = await CategoryModel.find({ slug: { $in: lookupSlugs } }).lean();
    const existing =
      slugMatches.find((category) => category.slug === seed.slug) ??
      slugMatches[0] ??
      (await CategoryModel.findOne({
        name: {
          $regex: `^${seed.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`,
          $options: 'i',
        },
      }).lean());
    const parent =
      seed.slug === 'tennis-bracelets'
        ? categoryIds.get('bracelets') ??
          (await CategoryModel.findOne({ slug: 'bracelets' }).select('_id').lean())?._id
        : null;
    if (seed.slug === 'tennis-bracelets' && !parent) {
      throw new Error('Bracelets must be seeded before Tennis Bracelets.');
    }

    for (const alias of slugMatches.filter(
      (category) => category._id.toString() !== existing?._id.toString()
    )) {
      await Promise.all([
        ProductModel.updateMany(
          { $or: [{ category: alias._id }, { categorySlug: alias.slug }] },
          {
            $set: {
              ...(existing ? { category: existing._id } : {}),
              categorySlug: seed.slug,
              categoryLabel: seed.name,
            },
          }
        ),
        ...(existing
          ? [
              CategoryModel.updateMany(
                { $or: [{ parentId: alias._id }, { parentCategorySlug: alias.slug }] },
                { $set: { parentId: existing._id, parentCategorySlug: seed.slug } }
              ),
              ProductModel.updateMany(
                { secondaryCategories: alias.slug },
                { $set: { 'secondaryCategories.$[matched]': seed.slug } },
                { arrayFilters: [{ matched: alias.slug }] }
              ),
            ]
          : []),
        CategoryModel.deleteOne({ _id: alias._id }),
      ]);
    }

    const menuOrder =
      existing?.menuOrder ??
      Number(
        (await CategoryModel.findOne().sort({ menuOrder: -1 }).select('menuOrder').lean())
          ?.menuOrder ?? 0
      ) + 1;
    const category = existing
      ? await CategoryModel.findByIdAndUpdate(
          existing._id,
          {
            $set: {
              name: seed.name,
              slug: seed.slug,
              description: seed.description,
              tagline: seed.description,
              image: seed.image,
              imagePublicId: extractCloudinaryPublicId(seed.image),
              parentId: parent ?? null,
              parentCategorySlug: parent ? 'bracelets' : null,
              sortOrder: seed.sortOrder,
              showOnHomepage: true,
              showInMenu: true,
              menuOrder,
              isActive: true,
              seoTitle: `${seed.name} | starry Jewellery`,
              seoDescription: seed.description,
            },
          },
          { new: true, runValidators: true }
        )
      : await CategoryModel.create({
          name: seed.name,
          slug: seed.slug,
          description: seed.description,
          tagline: seed.description,
          audience: 'Women',
          image: seed.image,
          imagePublicId: extractCloudinaryPublicId(seed.image),
          parentId: parent ?? null,
          parentCategorySlug: parent ? 'bracelets' : null,
          subcategories: [],
          sortOrder: seed.sortOrder,
          showOnHomepage: true,
          showInMenu: true,
          menuOrder,
          isActive: true,
          seoTitle: `${seed.name} | starry Jewellery`,
          seoDescription: seed.description,
        });

    if (!category) throw new Error(`Could not save category "${seed.name}".`);
    categoryIds.set(seed.slug, category._id);
    if (!existing && 'legacySlugs' in seed) {
      for (const legacySlug of seed.legacySlugs ?? []) {
        await Promise.all([
          ProductModel.updateMany(
            { categorySlug: legacySlug },
            {
              $set: {
                category: category._id,
                categorySlug: seed.slug,
                categoryLabel: seed.name,
              },
            }
          ),
          ProductModel.updateMany(
            { secondaryCategories: legacySlug },
            { $set: { 'secondaryCategories.$[matched]': seed.slug } },
            { arrayFilters: [{ matched: legacySlug }] }
          ),
          CategoryModel.updateMany(
            { parentCategorySlug: legacySlug },
            { $set: { parentId: category._id, parentCategorySlug: seed.slug } }
          ),
        ]);
      }
    }
    if (existing) {
      updated += 1;
      if (existing.slug !== seed.slug) {
        await Promise.all([
          ProductModel.updateMany(
            { $or: [{ category: existing._id }, { categorySlug: existing.slug }] },
            { $set: { category: existing._id, categorySlug: seed.slug, categoryLabel: seed.name } }
          ),
          CategoryModel.updateMany(
            { parentCategorySlug: existing.slug },
            { $set: { parentCategorySlug: seed.slug } }
          ),
          ProductModel.updateMany(
            { secondaryCategories: existing.slug },
            { $set: { 'secondaryCategories.$[matched]': seed.slug } },
            { arrayFilters: [{ matched: existing.slug }] }
          ),
          CategoryModel.updateMany(
            { parentId: existing._id },
            { $set: { parentCategorySlug: seed.slug } }
          ),
        ]);
      } else {
        await ProductModel.updateMany(
          { $or: [{ category: existing._id }, { categorySlug: existing.slug }] },
          { $set: { categoryLabel: seed.name } }
        );
      }
    } else {
      created += 1;
    }
  }

  await normalizeCategorySortOrder();
  console.log(`Seeded requested categories: created ${created}, updated ${updated}.`);
}

void main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Failed to seed categories:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

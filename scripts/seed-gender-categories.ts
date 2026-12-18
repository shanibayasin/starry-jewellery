import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { CategoryModel } from '../src/models/Category';

dotenv.config({ path: '.env.local' });

const categorySeeds = [
  {
    name: 'Earrings',
    slug: 'earrings',
    tagline: 'Earrings for everyday wear and special occasions',
    audience: 'Women',
    image: '/images/gold_jhumka_earrings_1796227151935.jpg',
  },
  {
    name: 'Necklaces',
    slug: 'necklaces',
    tagline: 'Statement and everyday necklaces',
    audience: 'Women',
    image: '/images/hero_bridal_gold_set_1796227151793.jpg',
  },
  {
    name: 'Rings',
    slug: 'rings',
    tagline: 'Rings made for meaningful moments',
    audience: 'Women',
    image: '/images/diamond_gold_ring_1796227152462.jpg',
  },
  {
    name: 'Bangles',
    slug: 'bangles',
    tagline: 'Traditional and modern bangles',
    audience: 'Women',
    image: '/images/gold_bangles_stack_1796227152887.jpg',
  },
  {
    name: 'Bracelets',
    slug: 'bracelets',
    tagline: 'Elegant bracelets for the wrist',
    audience: 'Women',
    image: '',
  },
  {
    name: 'Anklets',
    slug: 'anklets',
    tagline: 'Graceful anklets and payals',
    audience: 'Women',
    image: '',
  },
  {
    name: 'Nose Pins',
    slug: 'nose-pins',
    tagline: 'Delicate nose jewellery',
    audience: 'Women',
    image: '',
  },
  {
    name: 'Bridal Sets',
    slug: 'bridal-jewelry-sets',
    tagline: 'Complete bridal jewellery sets',
    audience: 'Women',
    image: '/images/hero_bridal_gold_set_1796227151793.jpg',
  },
  {
    name: "Men's Jewellery",
    slug: 'mens-jewellery',
    tagline: 'Chains, rings, bracelets, pendants, cufflinks, and kada',
    audience: 'Men',
    image: '/images/mens_signet_chain_1796227152695.jpg',
  },
  {
    name: 'Chains',
    slug: 'chains',
    tagline: 'Classic chains and necklaces for men',
    audience: 'Men',
    image: '/images/mens_signet_chain_1796227152695.jpg',
  },
  {
    name: "Men's Rings",
    slug: 'mens-rings',
    tagline: 'Signet and statement rings for men',
    audience: 'Men',
    image: '/images/diamond_gold_ring_1796227152462.jpg',
  },
  {
    name: "Men's Bracelets",
    slug: 'mens-bracelets',
    tagline: 'Refined bracelets and wristwear for men',
    audience: 'Men',
    image: '',
  },
  {
    name: 'Pendants',
    slug: 'pendants',
    tagline: 'Pendants designed for everyday wear',
    audience: 'Men',
    image: '/images/mens_signet_chain_1796227152695.jpg',
  },
  {
    name: 'Cufflinks',
    slug: 'cufflinks',
    tagline: 'Finishing details for formal occasions',
    audience: 'Men',
    image: '/images/mens_signet_chain_1796227152695.jpg',
  },
  {
    name: 'Kada',
    slug: 'mens-kada',
    tagline: 'Bold traditional kada bracelets',
    audience: 'Men',
    image: '/images/mens_signet_chain_1796227152695.jpg',
  },
] as const;

async function main() {
  await connectDB();
  let created = 0;
  let skipped = 0;

  for (const seed of categorySeeds) {
    const existing = await CategoryModel.exists({ slug: seed.slug });
    if (existing) {
      skipped += 1;
      continue;
    }
    const parent =
      seed.audience === 'Men' && seed.slug !== 'mens-jewellery'
        ? await CategoryModel.findOne({ slug: 'mens-jewellery' }).select('_id').lean()
        : null;
    await CategoryModel.create({
      ...seed,
      description: seed.tagline,
      showInMenu: true,
      menuOrder: 100,
      parentId: parent?._id ?? null,
      isActive: Boolean(seed.image.trim()),
    });
    created += 1;
  }

  console.log(`Created ${created} missing gender categories; left ${skipped} existing categories unchanged.`);
}

void main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    console.error(
      'Failed to seed gender categories:',
      message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

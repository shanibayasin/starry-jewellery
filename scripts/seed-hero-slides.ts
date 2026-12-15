import dotenv from 'dotenv';
import { connectDB } from '../src/lib/db';
import { HeroSlideModel } from '../src/models/HeroSlide';

dotenv.config({ path: '.env.local' });

const heroSlideSeeds = [
  {
    image: '/images/starry_hero_bridal_1796748249334.jpg',
    imagePublicId: '',
    title: 'Timeless Elegance in Every Detail',
    subtitle: 'Discover exquisite jewellery for moments that deserve to shine.',
    tagline: 'STARry · Timeless Craft',
    buttonText: 'Shop the Collection',
    buttonLink: '/shop',
    sortOrder: 1,
    isActive: true,
  },
  {
    image: '/images/hero_bridal_gold_set_1796227151793.jpg',
    imagePublicId: '',
    title: 'Bridal Heritage Atelier',
    subtitle: 'Celebrate your story with heirloom-inspired bridal details.',
    tagline: 'Made for your most meaningful moments',
    buttonText: 'Explore Bridal',
    buttonLink: '/collections/bridal',
    sortOrder: 2,
    isActive: true,
  },
  {
    image: '/images/diamond_gold_ring_1796227152462.jpg',
    imagePublicId: '',
    title: 'Minimal & Statement Jewellery',
    subtitle: 'Find the finishing touch for everyday style and special occasions.',
    tagline: 'A signature for every style',
    buttonText: 'Shop Jewellery',
    buttonLink: '/shop',
    sortOrder: 3,
    isActive: true,
  },
];

async function main() {
  await connectDB();
  const existingCount = await HeroSlideModel.countDocuments();
  if (existingCount > 0) {
    console.log(`Skipped hero slide seed: ${existingCount} slide(s) already exist.`);
    return;
  }

  const created = await HeroSlideModel.insertMany(heroSlideSeeds);
  console.log(`Seeded ${created.length} hero slides.`);
}

void main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Unknown error.';
  console.error(
    'Failed to seed hero slides:',
    message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]')
  );
  process.exitCode = 1;
});

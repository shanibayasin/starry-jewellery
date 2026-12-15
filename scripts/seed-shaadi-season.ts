import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../src/lib/db';
import { ShaadiSeasonCardModel } from '../src/models/ShaadiSeasonCard';
import { ShaadiSeasonSettingsModel } from '../src/models/ShaadiSeasonSettings';

dotenv.config({ path: '.env.local' });

const cardSeeds = [
  {
    title: 'Dholki',
    subtitle: 'Bright silk-thread bangles & light festive accents',
    image: '/images/gold_bangles_stack_1796227152887.jpg',
    href: '/category/bangles',
  },
  {
    title: 'Mayoun',
    subtitle: 'Floral ruby & pearl studs for intimate morning rituals',
    image: '/images/gold_jhumka_earrings_1796227151935.jpg',
    href: '/category/earrings',
  },
  {
    title: 'Mehndi',
    subtitle: 'Hand-crafted kundan bangles for vibrant dance nights',
    image: '/images/gold_bangles_stack_1796227152887.jpg',
    href: '/collections/festive-collection',
  },
  {
    title: 'Nikkah',
    subtitle: 'Soft & elegant emerald drops for your serene vows',
    image: '/images/starry_hero_bridal_1796748249334.jpg',
    href: '/category/jewelry-sets',
  },
  {
    title: 'Barat',
    subtitle: 'Full bridal set — necklace, earrings & maang tikka',
    image: '/images/hero_bridal_gold_set_1796227151793.jpg',
    href: '/collections/wedding-collection',
  },
  {
    title: 'Walima',
    subtitle: 'Diamond-cut crystal bangles for reception sparkle',
    image: '/images/diamond_gold_ring_1796227152462.jpg',
    href: '/collections/party-wear',
  },
];

async function main() {
  await connectDB();

  const existingCount = await ShaadiSeasonCardModel.countDocuments();
  await ShaadiSeasonSettingsModel.findOneAndUpdate(
    { key: 'shaadi-season' },
    {
      $setOnInsert: {
        key: 'shaadi-season',
        isEnabled: true,
        title: 'From Dholki to Walima',
        description:
          'Ready-made jewellery deals for each day of the wedding. Scroll through the functions.',
      },
    },
    { upsert: true, setDefaultsOnInsert: true, runValidators: true }
  );

  if (existingCount === 0) {
    const cards = await ShaadiSeasonCardModel.insertMany(
      cardSeeds.map((card, index) => ({
        ...card,
        sortOrder: index + 1,
        isActive: true,
      }))
    );
    console.log(`Seeded ${cards.length} active Shaadi Season cards.`);
  } else {
    console.log(`Skipped starter functions: Shaadi Season already has ${existingCount} card(s).`);
  }

  const ctaTitle = 'Need the full bridal look?';
  const existingCta = await ShaadiSeasonCardModel.findOne({
    title: ctaTitle,
    cardType: 'cta',
  }).lean();
  if (!existingCta) {
    const highest = await ShaadiSeasonCardModel.findOne()
      .sort({ sortOrder: -1 })
      .select('sortOrder')
      .lean();
    await ShaadiSeasonCardModel.create({
      title: ctaTitle,
      subtitle: 'Complete sets for the bride, with matching earrings.',
      image: '/images/hero_bridal_gold_set_1796227151793.jpg',
      href: '/category/bridal-jewelry-sets',
      cardType: 'cta',
      buttonLabel: 'BRIDAL SETS',
      sortOrder: Number(highest?.sortOrder ?? 0) + 1,
      isActive: true,
    });
    console.log('Added the bridal sets call-to-action card at the end of the carousel.');
  } else {
    console.log('Skipped: bridal sets call-to-action card already exists.');
  }
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : 'Shaadi Season seeding failed.');
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

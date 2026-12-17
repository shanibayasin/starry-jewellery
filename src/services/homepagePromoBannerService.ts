import { connectDB } from '@/lib/db';
import { INITIAL_HOMEPAGE_CONFIG } from '@/data/adminMockData';
import { HomepagePromoBannersModel } from '@/models/HomepagePromoBanners';
import type { AdminPromoBanner } from '@/types/admin';

export async function getHomepagePromoBanners(): Promise<AdminPromoBanner[]> {
  await connectDB();
  const record = await HomepagePromoBannersModel.findOne({ key: 'homepage' }).lean();
  return record
    ? record.banners.map((banner) => ({ ...banner }))
    : INITIAL_HOMEPAGE_CONFIG.promoBanners.map((banner) => ({ ...banner }));
}

export async function saveHomepagePromoBanners(
  banners: AdminPromoBanner[]
): Promise<AdminPromoBanner[]> {
  await connectDB();
  const record = await HomepagePromoBannersModel.findOneAndUpdate(
    { key: 'homepage' },
    { $set: { banners } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  ).lean();
  return (record?.banners ?? banners).map((banner) => ({ ...banner }));
}

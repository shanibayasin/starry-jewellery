import { connectDB } from '@/lib/db';
import { INITIAL_HOMEPAGE_CONFIG } from '@/data/adminMockData';
import { HomepagePromoBannersModel } from '@/models/HomepagePromoBanners';
import type { AdminPromoBanner } from '@/types/admin';

export async function getHomepagePromoBanners(): Promise<AdminPromoBanner[]> {
  const connection = await connectDB();
  const record = await HomepagePromoBannersModel.findOne({ key: 'homepage' }).lean();
  if (record) return record.banners.map((banner) => ({ ...banner }));

  const legacyBanners = await connection.connection
    .collection('banners')
    .find({})
    .sort({ createdAt: -1 })
    .limit(1)
    .toArray();
  const legacy = legacyBanners[0] as Record<string, unknown> | undefined;
  const image = legacy?.image ?? legacy?.imageUrl;
  if (legacy && typeof image === 'string' && image.trim()) {
    const defaults = INITIAL_HOMEPAGE_CONFIG.promoBanners;
    const status = legacy.status;
    const isActive =
      legacy.active !== false &&
      status !== false &&
      !(typeof status === 'string' && status.toLowerCase() === 'inactive');
    return [
      {
        id: String(legacy._id),
        title: String(legacy.title ?? defaults[0].title),
        subtitle: String(legacy.subtitle ?? legacy.description ?? defaults[0].subtitle),
        ctaLabel: String(legacy.buttonText ?? legacy.ctaLabel ?? defaults[0].ctaLabel),
        ctaLink: String(legacy.buttonLink ?? legacy.ctaLink ?? defaults[0].ctaLink),
        image,
        imagePublicId: String(legacy.imagePublicId ?? ''),
        active: isActive,
      },
      ...defaults.slice(1).map((banner) => ({ ...banner })),
    ];
  }

  return INITIAL_HOMEPAGE_CONFIG.promoBanners.map((banner) => ({ ...banner }));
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

import { connectDB } from '@/lib/db';
import { INITIAL_HOMEPAGE_CONFIG } from '@/data/adminMockData';
import { migrateFeaturedCategoryIds } from '@/lib/categorySelection';
import { HomepageCategorySettingsModel } from '@/models/HomepageCategorySettings';
import type { HomepageCategorySettings } from '@/types/admin';

function defaultSettings(): HomepageCategorySettings {
  return {
    showCategories: INITIAL_HOMEPAGE_CONFIG.showCategories,
    categoriesEyebrow: INITIAL_HOMEPAGE_CONFIG.categoriesEyebrow,
    categoriesTitle: INITIAL_HOMEPAGE_CONFIG.categoriesTitle,
    featuredCategoryIds: [...INITIAL_HOMEPAGE_CONFIG.featuredCategoryIds],
  };
}

function toSettings(
  record: Partial<HomepageCategorySettings> | null
): HomepageCategorySettings {
  const defaults = defaultSettings();
  return {
    showCategories: record?.showCategories ?? defaults.showCategories,
    categoriesEyebrow: record?.categoriesEyebrow ?? defaults.categoriesEyebrow,
    categoriesTitle: record?.categoriesTitle ?? defaults.categoriesTitle,
    featuredCategoryIds: migrateFeaturedCategoryIds(
      record?.featuredCategoryIds ?? defaults.featuredCategoryIds
    ),
  };
}

export async function getHomepageCategorySettings(): Promise<HomepageCategorySettings> {
  await connectDB();
  const record = await HomepageCategorySettingsModel.findOne({ key: 'homepage' })
    .select('showCategories categoriesEyebrow categoriesTitle featuredCategoryIds')
    .lean();
  return toSettings(record);
}

export async function saveHomepageCategorySettings(
  settings: HomepageCategorySettings
): Promise<HomepageCategorySettings> {
  await connectDB();
  const normalized = toSettings(settings);
  const record = await HomepageCategorySettingsModel.findOneAndUpdate(
    { key: 'homepage' },
    { $set: normalized },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  )
    .select('showCategories categoriesEyebrow categoriesTitle featuredCategoryIds')
    .lean();
  return toSettings(record ?? normalized);
}

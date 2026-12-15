import mongoose from 'mongoose';
import { CATEGORIES } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { CategoryModel } from '@/models/Category';
import { MenuLinkModel, type IMenuLink } from '@/models/MenuLink';
import { MenuSettingsModel, type IMenuSettings } from '@/models/MenuSettings';
import { mapCategoryDoc } from '@/services/categoryService';
import type { MenuData, MenuLink, MenuLinkKind, MenuSettings } from '@/types/menu';
import type { CategoryInfo } from '@/types/store';

const SETTINGS_KEY = 'main-menu';

export const DEFAULT_MENU_SETTINGS: MenuSettings = {
  isEnabled: true,
  showCategories: true,
  showQuickLinks: true,
  showFooterLinks: true,
  showSearch: true,
};

const DEFAULT_QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop All Jewellery', href: '/shop' },
  { label: 'New Arrivals', href: '/shop?filter=new' },
  { label: 'Featured', href: '/featured-products' },
  { label: 'Best Sellers', href: '/shop?sort=best-selling' },
  { label: 'Bridal Collection', href: '/collections/bridal-atelier' },
  { label: 'Sale', href: '/sale' },
];

const DEFAULT_FOOTER_LINKS = [
  { groupLabel: 'Shop jewellery', label: 'New arrivals', href: '/shop?filter=new' },
  { groupLabel: 'Shop jewellery', label: 'Best sellers', href: '/shop?sort=popular' },
  { groupLabel: 'Shop jewellery', label: 'Necklace sets', href: '/category/jewelry-sets' },
  { groupLabel: 'Shop jewellery', label: 'Earrings', href: '/category/earrings' },
  { groupLabel: 'Shop jewellery', label: 'Bridal jewellery', href: '/collections/bridal-atelier' },
  { groupLabel: 'Shop jewellery', label: 'Shop all jewellery', href: '/shop' },
  { groupLabel: 'Customer care', label: 'Track your order', href: '/track-order' },
  { groupLabel: 'Customer care', label: 'How to order', href: '/faq' },
  { groupLabel: 'Customer care', label: 'Shipping rates', href: '/shipping-returns' },
  { groupLabel: 'Customer care', label: 'FAQs', href: '/faq' },
  { groupLabel: 'Customer care', label: 'Store locations & contact', href: '/contact' },
  { groupLabel: 'Customer care', label: 'International shopping', href: '/shipping-returns' },
  { groupLabel: 'About starry', label: 'Our story', href: '/about' },
  { groupLabel: 'About starry', label: 'Our founder', href: '/about' },
  { groupLabel: 'About starry', label: 'Customer reviews', href: '/#customer-reviews' },
  { groupLabel: 'About starry', label: 'Journal', href: '/blog' },
  { groupLabel: 'About starry', label: 'Our responsibility', href: '/about' },
];

function mapSettings(doc?: IMenuSettings | null): MenuSettings {
  return {
    isEnabled: doc?.isEnabled ?? DEFAULT_MENU_SETTINGS.isEnabled,
    showCategories: doc?.showCategories ?? DEFAULT_MENU_SETTINGS.showCategories,
    showQuickLinks: doc?.showQuickLinks ?? DEFAULT_MENU_SETTINGS.showQuickLinks,
    showFooterLinks: doc?.showFooterLinks ?? DEFAULT_MENU_SETTINGS.showFooterLinks,
    showSearch: doc?.showSearch ?? DEFAULT_MENU_SETTINGS.showSearch,
  };
}

function mapLink(doc: IMenuLink | (Record<string, unknown> & { _id: unknown })): MenuLink {
  const label = String(doc.label);
  const savedHref = String(doc.href);
  const normalizedLabel = label.toLowerCase();
  let href = savedHref;
  if (normalizedLabel.includes('track')) {
    href = '/track-order';
  } else if (normalizedLabel.includes('faq') || normalizedLabel.includes('how to order')) {
    href = '/faq';
  } else if (
    normalizedLabel.includes('shipping') ||
    normalizedLabel.includes('international')
  ) {
    href = '/shipping-returns';
  } else if (normalizedLabel.includes('customer review')) {
    href = '/#customer-reviews';
  } else if (savedHref === '/category/jewellery-sets') {
    href = '/category/jewelry-sets';
  } else if (savedHref === '/collections/bridal' || savedHref === '/collections/bridal/') {
    href = '/collections/bridal-atelier';
  }

  return {
    id: String(doc._id),
    kind: doc.kind === 'footer' ? 'footer' : 'quick',
    label,
    href,
    groupLabel: String(doc.groupLabel ?? ''),
    sortOrder: Number(doc.sortOrder ?? 100),
    isActive: doc.isActive !== false,
  };
}

function mapDefaultLinks(
  kind: MenuLinkKind,
  defaults: Array<{ label: string; href: string; groupLabel?: string }>
): MenuLink[] {
  return defaults.map((link, index) => ({
    id: `default-${kind}-${index}`,
    kind,
    label: link.label,
    href: link.href,
    groupLabel: link.groupLabel ?? '',
    sortOrder: index + 1,
    isActive: true,
  }));
}

async function getMenuCategories(activeOnly: boolean): Promise<CategoryInfo[]> {
  const docs = await CategoryModel.find({
    ...(activeOnly
      ? {
          isActive: true,
          showInMenu: { $ne: false },
          audience: { $in: ['Women', 'Men'] },
        }
      : {}),
  })
    .sort({ menuOrder: 1, createdAt: 1 })
    .lean();
  return docs.map((doc) => mapCategoryDoc(doc));
}

export async function getPublicMenuData(): Promise<MenuData> {
  if (!isMongoConfigured()) {
    const categories = CATEGORIES.filter((category) => category.isActive !== false);
    return {
      settings: DEFAULT_MENU_SETTINGS,
      categories: categories.map((category) => ({
        ...category,
        showInMenu: true,
      })),
      quickLinks: mapDefaultLinks('quick', DEFAULT_QUICK_LINKS),
      footerLinks: [],
    };
  }

  await connectDB();
  const settingsDoc = await MenuSettingsModel.findOne({ key: SETTINGS_KEY }).lean();
  const [categories, quickDocs, footerDocs] = await Promise.all([
    getMenuCategories(true),
    MenuLinkModel.find({ kind: 'quick', isActive: true })
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean(),
    MenuLinkModel.find({ kind: 'footer', isActive: true })
      .sort({ groupLabel: 1, sortOrder: 1, createdAt: 1 })
      .lean(),
  ]);
  const defaultsLoaded = settingsDoc?.defaultsLoaded === true;

  return {
    settings: mapSettings(settingsDoc),
    categories,
    quickLinks: quickDocs.length || defaultsLoaded
      ? quickDocs.map((doc) => mapLink(doc))
      : mapDefaultLinks('quick', DEFAULT_QUICK_LINKS),
    footerLinks: footerDocs.map((doc) => mapLink(doc)),
  };
}

export async function getAdminMenuData(): Promise<MenuData> {
  await connectDB();
  let settings = await MenuSettingsModel.findOneAndUpdate(
    { key: SETTINGS_KEY },
    { $setOnInsert: { key: SETTINGS_KEY } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  if (!settings.categoryOrderInitialized) {
    const categoryIds = await CategoryModel.find()
      .sort({ createdAt: 1 })
      .select('_id')
      .lean();
    if (categoryIds.length > 0) {
      await CategoryModel.bulkWrite(
        categoryIds.map((category, index) => ({
          updateOne: {
            filter: { _id: category._id },
            update: { $set: { menuOrder: index + 1 } },
          },
        }))
      );
    }
    const initializedSettings = await MenuSettingsModel.findOneAndUpdate(
      { key: SETTINGS_KEY },
      { $set: { categoryOrderInitialized: true } },
      { new: true }
    );
    if (!initializedSettings) {
      throw new Error('Could not initialize menu category ordering.');
    }
    settings = initializedSettings;
  }

  if (!settings.defaultsLoaded) {
    const [quickCount, footerCount] = await Promise.all([
      MenuLinkModel.countDocuments({ kind: 'quick' }),
      MenuLinkModel.countDocuments({ kind: 'footer' }),
    ]);
    const seedLinks = [
      ...(quickCount === 0
        ? DEFAULT_QUICK_LINKS.map((link, index) => ({
            ...link,
            kind: 'quick' as const,
            sortOrder: index + 1,
            isActive: true,
          }))
        : []),
      ...(footerCount === 0
        ? DEFAULT_FOOTER_LINKS.map((link, index) => ({
            ...link,
            kind: 'footer' as const,
            sortOrder: index + 1,
            isActive: true,
          }))
        : []),
    ];
    if (seedLinks.length) await MenuLinkModel.insertMany(seedLinks);
    const updatedSettings = await MenuSettingsModel.findOneAndUpdate(
      { key: SETTINGS_KEY },
      { $set: { defaultsLoaded: true } },
      { new: true }
    );
    if (!updatedSettings) {
      throw new Error('Could not initialize default menu settings.');
    }
    settings = updatedSettings;
  }

  const [categories, quickDocs, footerDocs] = await Promise.all([
    getMenuCategories(false),
    MenuLinkModel.find({ kind: 'quick' }).sort({ sortOrder: 1, createdAt: 1 }).lean(),
    MenuLinkModel.find({ kind: 'footer' })
      .sort({ groupLabel: 1, sortOrder: 1, createdAt: 1 })
      .lean(),
  ]);
  return {
    settings: mapSettings(settings),
    categories,
    quickLinks: quickDocs.map((doc) => mapLink(doc)),
    footerLinks: footerDocs.map((doc) => mapLink(doc)),
  };
}

export async function updateMenuSettings(
  updates: Partial<MenuSettings>
): Promise<MenuSettings> {
  await connectDB();
  const doc = await MenuSettingsModel.findOneAndUpdate(
    { key: SETTINGS_KEY },
    { $set: updates },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
  ).lean();
  return mapSettings(doc);
}

export async function createMenuLink(input: {
  kind: MenuLinkKind;
  label: string;
  href: string;
  groupLabel?: string;
  isActive?: boolean;
  sortOrder?: number;
}): Promise<MenuLink> {
  await connectDB();
  const highest = await MenuLinkModel.findOne({
    kind: input.kind,
    groupLabel: input.groupLabel ?? '',
  })
    .sort({ sortOrder: -1 })
    .select('sortOrder')
    .lean();
  const doc = await MenuLinkModel.create({
    ...input,
    groupLabel: input.kind === 'footer' ? input.groupLabel ?? '' : '',
    sortOrder: input.sortOrder ?? Number(highest?.sortOrder ?? 0) + 1,
  });
  return mapLink(doc);
}

export async function updateMenuLink(
  id: string,
  updates: Partial<{
    label: string;
    href: string;
    groupLabel: string;
    sortOrder: number;
    isActive: boolean;
  }>
): Promise<MenuLink | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const doc = await MenuLinkModel.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();
  return doc ? mapLink(doc) : null;
}

export async function deleteMenuLink(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;
  const deleted = await MenuLinkModel.findByIdAndDelete(id);
  return Boolean(deleted);
}

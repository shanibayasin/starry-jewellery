import mongoose from 'mongoose';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';
import { connectDB } from '@/lib/db';
import { ShaadiSeasonCardModel, type IShaadiSeasonCard } from '@/models/ShaadiSeasonCard';
import {
  ShaadiSeasonSettingsModel,
  type IShaadiSeasonSettings,
} from '@/models/ShaadiSeasonSettings';
import type {
  ShaadiSeasonCard as ShaadiSeasonCardData,
  ShaadiSeasonCardInput,
  ShaadiSeasonSectionData,
} from '@/types/shaadiSeason';

const SETTINGS_ID = 'shaadi-season';
const DEFAULT_TITLE = 'From Dholki to Walima';
const DEFAULT_DESCRIPTION =
  'Ready-made jewellery deals for each day of the wedding. Scroll through the functions.';

function mapCard(doc: IShaadiSeasonCard | (Record<string, unknown> & { _id: unknown })): ShaadiSeasonCardData {
  return {
    id: String(doc._id),
    title: String(doc.title),
    subtitle: String(doc.subtitle ?? ''),
    image: String(doc.image),
    href: String(doc.href),
    cardType: doc.cardType === 'cta' ? 'cta' : 'image',
    buttonLabel: String(doc.buttonLabel || 'BRIDAL SETS'),
    sortOrder: Number(doc.sortOrder ?? 0),
    isActive: doc.isActive !== false,
    createdAt: new Date(doc.createdAt as string | Date).toISOString(),
    updatedAt: new Date(doc.updatedAt as string | Date).toISOString(),
  };
}

function mapSettings(
  doc?: IShaadiSeasonSettings | null
): Omit<ShaadiSeasonSectionData, 'cards'> {
  return {
    isEnabled: doc?.isEnabled ?? true,
    title: doc?.title || DEFAULT_TITLE,
    description: doc?.description ?? DEFAULT_DESCRIPTION,
  };
}

export async function getShaadiSeasonAdminData(): Promise<ShaadiSeasonSectionData> {
  await connectDB();
  const [settings, docs] = await Promise.all([
    ShaadiSeasonSettingsModel.findOne({ key: SETTINGS_ID }).lean(),
    ShaadiSeasonCardModel.find().sort({ sortOrder: 1, createdAt: 1 }).lean(),
  ]);
  return {
    ...mapSettings(settings),
    cards: docs.map((doc) => mapCard(doc)),
  };
}

export async function getPublishedShaadiSeason(): Promise<ShaadiSeasonSectionData> {
  await connectDB();
  const settings = await ShaadiSeasonSettingsModel.findOne({ key: SETTINGS_ID }).lean();
  if (settings?.isEnabled === false) {
    return { ...mapSettings(settings), cards: [] };
  }
  const docs = await ShaadiSeasonCardModel.find({ isActive: true })
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();
  return {
    ...mapSettings(settings),
    cards: docs.map((doc) => mapCard(doc)),
  };
}

export async function updateShaadiSeasonSettings(
  updates: Partial<Pick<ShaadiSeasonSectionData, 'isEnabled' | 'title' | 'description'>>
): Promise<Omit<ShaadiSeasonSectionData, 'cards'>> {
  await connectDB();
  const doc = await ShaadiSeasonSettingsModel.findOneAndUpdate(
    { key: SETTINGS_ID },
    { $set: updates },
    { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true, runValidators: true }
  ).lean();
  return mapSettings(doc);
}

export async function createShaadiSeasonCard(
  input: ShaadiSeasonCardInput
): Promise<ShaadiSeasonCardData> {
  await connectDB();
  let sortOrder = input.sortOrder;
  if (sortOrder === undefined) {
    const highest = await ShaadiSeasonCardModel.findOne().sort({ sortOrder: -1 }).select('sortOrder').lean();
    sortOrder = Number(highest?.sortOrder ?? 0) + 1;
  }
  const doc = await ShaadiSeasonCardModel.create({
    ...input,
    imagePublicId: extractCloudinaryPublicId(input.image),
    sortOrder,
  });
  return mapCard(doc);
}

export async function updateShaadiSeasonCard(
  id: string,
  updates: Partial<ShaadiSeasonCardInput>
): Promise<ShaadiSeasonCardData | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const doc = await ShaadiSeasonCardModel.findByIdAndUpdate(id, {
    $set: {
      ...updates,
      ...(updates.image !== undefined
        ? { imagePublicId: extractCloudinaryPublicId(updates.image) }
        : {}),
    },
  }, {
    returnDocument: 'after',
    runValidators: true,
  }).lean();
  return doc ? mapCard(doc) : null;
}

export async function deleteShaadiSeasonCard(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;
  const deleted = await ShaadiSeasonCardModel.findByIdAndDelete(id);
  return Boolean(deleted);
}

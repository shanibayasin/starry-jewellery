import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import { HeroSlideModel, type IHeroSlide } from '@/models/HeroSlide';
import type { HeroSlide as HeroSlideData } from '@/types/heroSlide';
import type { z } from 'zod';
import { heroSlideInputSchema } from '@/lib/heroSlideValidation';
import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';

export type HeroSlideInput = z.infer<typeof heroSlideInputSchema>;

function mapHeroSlide(
  doc: IHeroSlide | (Record<string, unknown> & { _id: unknown })
): HeroSlideData {
  return {
    id: String(doc._id),
    image: String(doc.image),
    imagePublicId: String(doc.imagePublicId || extractCloudinaryPublicId(String(doc.image ?? ''))),
    imagePosition: String(doc.imagePosition ?? 'center center'),
    mobileImage: String(doc.mobileImage ?? ''),
    mobileImagePublicId: String(
      doc.mobileImagePublicId || extractCloudinaryPublicId(String(doc.mobileImage ?? ''))
    ),
    mobileImagePosition: String(doc.mobileImagePosition ?? 'center center'),
    imageScale: Number(doc.imageScale ?? 100),
    desktopWidth: Number(doc.desktopWidth ?? 1600),
    desktopHeight: Number(doc.desktopHeight ?? 900),
    mobileWidth: Number(doc.mobileWidth ?? 400),
    mobileHeight: Number(doc.mobileHeight ?? 225),
    sortOrder: Number(doc.sortOrder ?? 0),
    isActive: doc.isActive !== false,
    createdAt: new Date(doc.createdAt as string | Date).toISOString(),
    updatedAt: new Date(doc.updatedAt as string | Date).toISOString(),
  };
}

export async function listHeroSlides(activeOnly = false): Promise<HeroSlideData[]> {
  await connectDB();
  const docs = await HeroSlideModel.find(activeOnly ? { isActive: true } : {})
    .sort({ sortOrder: 1, _id: 1 })
    .lean();
  return docs.map((doc) => mapHeroSlide(doc));
}

export async function createHeroSlide(input: HeroSlideInput): Promise<HeroSlideData> {
  await connectDB();
  let sortOrder = input.sortOrder;
  if (sortOrder === undefined) {
    const highest = await HeroSlideModel.findOne()
      .sort({ sortOrder: -1 })
      .select('sortOrder')
      .lean();
    sortOrder = Number(highest?.sortOrder ?? 0) + 1;
  }
  const doc = await HeroSlideModel.create({
    ...input,
    imagePublicId: input.imagePublicId || extractCloudinaryPublicId(input.image),
    mobileImagePublicId:
      input.mobileImagePublicId || extractCloudinaryPublicId(input.mobileImage || ''),
    sortOrder,
  });
  return mapHeroSlide(doc);
}

export async function updateHeroSlide(
  id: string,
  updates: Partial<HeroSlideInput>
): Promise<HeroSlideData | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const doc = await HeroSlideModel.findByIdAndUpdate(
    id,
    {
      $set: {
        ...updates,
        ...(updates.image !== undefined && updates.imagePublicId === undefined
          ? { imagePublicId: extractCloudinaryPublicId(updates.image) }
          : {}),
        ...(updates.mobileImage !== undefined && updates.mobileImagePublicId === undefined
          ? { mobileImagePublicId: extractCloudinaryPublicId(updates.mobileImage) }
          : {}),
      },
    },
    { returnDocument: 'after', runValidators: true }
  ).lean();
  return doc ? mapHeroSlide(doc) : null;
}

export async function deleteHeroSlide(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;
  return Boolean(await HeroSlideModel.findByIdAndDelete(id));
}

export async function reorderHeroSlides(slideIds: string[]): Promise<HeroSlideData[] | null> {
  await connectDB();
  if (new Set(slideIds).size !== slideIds.length) return null;
  if (slideIds.some((id) => !mongoose.Types.ObjectId.isValid(id))) return null;

  const existing = await HeroSlideModel.find().select('_id').lean();
  const existingIds = new Set(existing.map((doc) => String(doc._id)));
  if (
    slideIds.length !== existingIds.size ||
    slideIds.some((id) => !existingIds.has(id))
  ) {
    return null;
  }

  if (slideIds.length > 0) {
    await HeroSlideModel.bulkWrite(
      slideIds.map((id, index) => ({
        updateOne: {
          filter: { _id: id },
          update: { $set: { sortOrder: index + 1 } },
        },
      }))
    );
  }

  return listHeroSlides();
}

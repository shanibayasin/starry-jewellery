import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import { SaleCampaignModel, type ISaleCampaign } from '@/models/SaleCampaign';
import type { SaleCampaign } from '@/types/saleCampaign';
import type { z } from 'zod';
import { saleCampaignSchema } from '@/lib/saleCampaignValidation';

export type SaleCampaignInput = z.infer<typeof saleCampaignSchema>;

function mapSaleCampaign(
  doc: ISaleCampaign | (Record<string, unknown> & { _id: unknown })
): SaleCampaign {
  return {
    id: String(doc._id),
    title: String(doc.title),
    discountText: String(doc.discountText),
    buttonText: String(doc.buttonText),
    buttonLink: String(doc.buttonLink),
    startsAt: new Date(doc.startsAt as string | Date).toISOString(),
    endsAt: new Date(doc.endsAt as string | Date).toISOString(),
    isActive: doc.isActive === true,
    createdAt: new Date(doc.createdAt as string | Date).toISOString(),
    updatedAt: new Date(doc.updatedAt as string | Date).toISOString(),
  };
}

export async function listSaleCampaigns(): Promise<SaleCampaign[]> {
  await connectDB();
  const docs = await SaleCampaignModel.find().sort({ startsAt: -1, _id: -1 }).lean();
  return docs.map((doc) => mapSaleCampaign(doc));
}

export async function getCurrentSaleCampaign(
  now: Date = new Date()
): Promise<SaleCampaign | null> {
  await connectDB();
  const doc = await SaleCampaignModel.findOne({
    isActive: true,
    startsAt: { $lte: now },
    endsAt: { $gt: now },
  })
    .sort({ startsAt: -1, _id: -1 })
    .lean();
  return doc ? mapSaleCampaign(doc) : null;
}

export async function createSaleCampaign(input: SaleCampaignInput): Promise<SaleCampaign> {
  await connectDB();
  const doc = await SaleCampaignModel.create({
    ...input,
    startsAt: new Date(input.startsAt),
    endsAt: new Date(input.endsAt),
  });
  return mapSaleCampaign(doc);
}

export async function updateSaleCampaign(
  id: string,
  input: SaleCampaignInput
): Promise<SaleCampaign | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const doc = await SaleCampaignModel.findByIdAndUpdate(
    id,
    {
      ...input,
      startsAt: new Date(input.startsAt),
      endsAt: new Date(input.endsAt),
    },
    { returnDocument: 'after', runValidators: true }
  ).lean();
  return doc ? mapSaleCampaign(doc) : null;
}

export async function deleteSaleCampaign(id: string): Promise<boolean> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return false;
  return Boolean(await SaleCampaignModel.findByIdAndDelete(id));
}

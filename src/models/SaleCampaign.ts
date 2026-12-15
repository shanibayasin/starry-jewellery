import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ISaleCampaign extends Document {
  title: string;
  discountText: string;
  buttonText: string;
  buttonLink: string;
  startsAt: Date;
  endsAt: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SaleCampaignSchema = new Schema<ISaleCampaign>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    discountText: { type: String, required: true, trim: true, maxlength: 100 },
    buttonText: { type: String, required: true, trim: true, maxlength: 80 },
    buttonLink: { type: String, required: true, trim: true, maxlength: 2048 },
    startsAt: { type: Date, required: true, index: true },
    endsAt: { type: Date, required: true, index: true },
    isActive: { type: Boolean, required: true, default: true, index: true },
  },
  { timestamps: true }
);

SaleCampaignSchema.index({ isActive: 1, startsAt: 1, endsAt: 1 });

export const SaleCampaignModel: Model<ISaleCampaign> =
  mongoose.models.SaleCampaign ||
  mongoose.model<ISaleCampaign>('SaleCampaign', SaleCampaignSchema);

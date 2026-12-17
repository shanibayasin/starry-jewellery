import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IShaadiSeasonCard extends Document {
  title: string;
  subtitle: string;
  image: string;
  imagePublicId: string;
  href: string;
  cardType: 'image' | 'cta';
  buttonLabel: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ShaadiSeasonCardSchema = new Schema<IShaadiSeasonCard>(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    subtitle: { type: String, default: '', trim: true, maxlength: 180 },
    image: { type: String, required: true, trim: true },
    imagePublicId: { type: String, default: '', trim: true },
    href: { type: String, required: true, trim: true, maxlength: 2048 },
    cardType: { type: String, enum: ['image', 'cta'], default: 'image' },
    buttonLabel: { type: String, default: 'BRIDAL SETS', trim: true, maxlength: 32 },
    sortOrder: { type: Number, required: true, default: 0, min: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

ShaadiSeasonCardSchema.index({ sortOrder: 1, createdAt: 1 });

export const ShaadiSeasonCardModel: Model<IShaadiSeasonCard> =
  mongoose.models.ShaadiSeasonCard ||
  mongoose.model<IShaadiSeasonCard>('ShaadiSeasonCard', ShaadiSeasonCardSchema);

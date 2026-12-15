import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IShaadiSeasonSettings extends Document {
  key: string;
  isEnabled: boolean;
  title: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const ShaadiSeasonSettingsSchema = new Schema<IShaadiSeasonSettings>(
  {
    key: { type: String, required: true, unique: true, default: 'shaadi-season' },
    isEnabled: { type: Boolean, default: true },
    title: { type: String, default: 'From Dholki to Walima', trim: true },
    description: {
      type: String,
      default: 'Ready-made jewellery deals for each day of the wedding. Scroll through the functions.',
      trim: true,
    },
  },
  { timestamps: true }
);

export const ShaadiSeasonSettingsModel: Model<IShaadiSeasonSettings> =
  mongoose.models.ShaadiSeasonSettings ||
  mongoose.model<IShaadiSeasonSettings>('ShaadiSeasonSettings', ShaadiSeasonSettingsSchema);

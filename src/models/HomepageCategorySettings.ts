import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type { HomepageCategorySettings } from '@/types/admin';

export interface IHomepageCategorySettings extends HomepageCategorySettings, Document {
  key: string;
  createdAt: Date;
  updatedAt: Date;
}

const HomepageCategorySettingsSchema = new Schema<IHomepageCategorySettings>(
  {
    key: { type: String, required: true, unique: true, default: 'homepage' },
    showCategories: { type: Boolean, required: true, default: true },
    categoriesEyebrow: { type: String, required: true, trim: true, maxlength: 120 },
    categoriesTitle: { type: String, required: true, trim: true, maxlength: 150 },
    featuredCategoryIds: {
      type: [{ type: String, trim: true, maxlength: 100 }],
      default: [],
    },
  },
  { timestamps: true }
);

export const HomepageCategorySettingsModel: Model<IHomepageCategorySettings> =
  mongoose.models.HomepageCategorySettings ||
  mongoose.model<IHomepageCategorySettings>(
    'HomepageCategorySettings',
    HomepageCategorySettingsSchema
  );

import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IMenuSettings extends Document {
  key: string;
  isEnabled: boolean;
  showCategories: boolean;
  showQuickLinks: boolean;
  showFooterLinks: boolean;
  showSearch: boolean;
  categoryOrderInitialized: boolean;
  defaultsLoaded: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MenuSettingsSchema = new Schema<IMenuSettings>(
  {
    key: { type: String, required: true, unique: true, default: 'main-menu' },
    isEnabled: { type: Boolean, default: true },
    showCategories: { type: Boolean, default: true },
    showQuickLinks: { type: Boolean, default: true },
    showFooterLinks: { type: Boolean, default: true },
    showSearch: { type: Boolean, default: true },
    categoryOrderInitialized: { type: Boolean, default: false },
    defaultsLoaded: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const MenuSettingsModel: Model<IMenuSettings> =
  mongoose.models.MenuSettings ||
  mongoose.model<IMenuSettings>('MenuSettings', MenuSettingsSchema);

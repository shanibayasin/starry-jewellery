import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type { AdminPromoBanner } from '@/types/admin';

export interface IHomepagePromoBanners extends Document {
  key: string;
  banners: AdminPromoBanner[];
  createdAt: Date;
  updatedAt: Date;
}

const PromoBannerSchema = new Schema<AdminPromoBanner>(
  {
    id: { type: String, required: true, trim: true, maxlength: 100 },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    subtitle: { type: String, required: true, trim: true, maxlength: 180 },
    ctaLabel: { type: String, required: true, trim: true, maxlength: 60 },
    ctaLink: { type: String, required: true, trim: true, maxlength: 500 },
    image: { type: String, required: true, trim: true, maxlength: 2048 },
    imagePublicId: { type: String, default: '', trim: true, maxlength: 255 },
    active: { type: Boolean, default: true },
  },
  { _id: false }
);

const HomepagePromoBannersSchema = new Schema<IHomepagePromoBanners>(
  {
    key: { type: String, required: true, unique: true, default: 'homepage' },
    banners: { type: [PromoBannerSchema], default: [] },
  },
  { timestamps: true }
);

export const HomepagePromoBannersModel: Model<IHomepagePromoBanners> =
  mongoose.models.HomepagePromoBanners ||
  mongoose.model<IHomepagePromoBanners>('HomepagePromoBanners', HomepagePromoBannersSchema);

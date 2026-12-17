import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IHeroSlide extends Document {
  image: string;
  imagePublicId: string;
  imagePosition: string;
  mobileImage: string;
  mobileImagePublicId: string;
  mobileImagePosition: string;
  imageScale: number;
  desktopWidth: number;
  desktopHeight: number;
  mobileWidth: number;
  mobileHeight: number;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const HeroSlideSchema = new Schema<IHeroSlide>(
  {
    image: { type: String, required: true, trim: true },
    imagePublicId: { type: String, default: '', trim: true },
    imagePosition: { type: String, default: 'center center', trim: true, maxlength: 40 },
    mobileImage: { type: String, default: '', trim: true },
    mobileImagePublicId: { type: String, default: '', trim: true, maxlength: 255 },
    mobileImagePosition: { type: String, default: 'center center', trim: true, maxlength: 40 },
    imageScale: { type: Number, default: 100, min: 100, max: 150 },
    desktopWidth: { type: Number, default: 1600, min: 100, max: 8192 },
    desktopHeight: { type: Number, default: 900, min: 100, max: 8192 },
    mobileWidth: { type: Number, default: 400, min: 100, max: 8192 },
    mobileHeight: { type: Number, default: 225, min: 100, max: 8192 },
    sortOrder: { type: Number, required: true, default: 0, min: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

HeroSlideSchema.index({ isActive: 1, sortOrder: 1 });

export const HeroSlideModel: Model<IHeroSlide> =
  mongoose.models.HeroSlide || mongoose.model<IHeroSlide>('HeroSlide', HeroSlideSchema);

import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IHeroSlide extends Document {
  image: string;
  imagePublicId: string;
  imagePosition: string;
  imageScale: number;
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
    imageScale: { type: Number, default: 100, min: 100, max: 150 },
    sortOrder: { type: Number, required: true, default: 0, min: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

HeroSlideSchema.index({ isActive: 1, sortOrder: 1 });

export const HeroSlideModel: Model<IHeroSlide> =
  mongoose.models.HeroSlide || mongoose.model<IHeroSlide>('HeroSlide', HeroSlideSchema);

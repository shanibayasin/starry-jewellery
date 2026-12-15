import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IHeroSlide extends Document {
  image: string;
  imagePublicId: string;
  title: string;
  subtitle: string;
  tagline: string;
  buttonText: string;
  buttonLink: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const HeroSlideSchema = new Schema<IHeroSlide>(
  {
    image: { type: String, required: true, trim: true },
    imagePublicId: { type: String, default: '', trim: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    subtitle: { type: String, default: '', trim: true, maxlength: 300 },
    tagline: { type: String, default: '', trim: true, maxlength: 120 },
    buttonText: { type: String, required: true, trim: true, maxlength: 80 },
    buttonLink: { type: String, required: true, trim: true, maxlength: 2048 },
    sortOrder: { type: Number, required: true, default: 0, min: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

HeroSlideSchema.index({ isActive: 1, sortOrder: 1 });

export const HeroSlideModel: Model<IHeroSlide> =
  mongoose.models.HeroSlide || mongoose.model<IHeroSlide>('HeroSlide', HeroSlideSchema);

import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  slug: string;
  tagline: string;
  audience: 'Women' | 'Men' | 'Youth' | 'Curated';
  image: string;
  imagePosition?: string;
  parentCategorySlug?: string | null;
  subcategories: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    audience: {
      type: String,
      enum: ['Women', 'Men', 'Youth', 'Curated'],
      default: 'Women',
    },
    image: { type: String, required: true, trim: true },
    imagePosition: { type: String, default: 'center center' },
    parentCategorySlug: { type: String, default: null },
    subcategories: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CategoryModel: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

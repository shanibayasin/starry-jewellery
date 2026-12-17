import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  slug: string;
  tagline: string;
  audience: 'Women' | 'Men' | 'Youth' | 'Curated';
  image: string;
  imagePublicId: string;
  imagePosition?: string;
  parentCategorySlug?: string | null;
  subcategories: string[];
  showInMenu: boolean;
  menuOrder: number;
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
    image: {
      type: String,
      required: function (this: ICategory) {
        return this.isActive;
      },
      default: '',
      trim: true,
    },
    imagePublicId: { type: String, default: '', trim: true },
    imagePosition: { type: String, default: 'center center' },
    parentCategorySlug: { type: String, default: null },
    subcategories: { type: [String], default: [] },
    showInMenu: { type: Boolean, default: true },
    menuOrder: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CategoryModel: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

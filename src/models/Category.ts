import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  slug: string;
  description: string;
  tagline: string;
  audience: 'Women' | 'Men' | 'Youth' | 'Curated';
  image: string;
  imagePublicId: string;
  imagePosition?: string;
  parentId?: mongoose.Types.ObjectId | null;
  parentCategorySlug?: string | null;
  subcategories: string[];
  sortOrder: number;
  showOnHomepage: boolean;
  showInMenu: boolean;
  menuOrder: number;
  isActive: boolean;
  seoTitle: string;
  seoDescription: string;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: '', trim: true },
    tagline: { type: String, default: '', trim: true },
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
    parentId: { type: Schema.Types.ObjectId, ref: 'Category', default: null, index: true },
    parentCategorySlug: { type: String, default: null },
    subcategories: { type: [String], default: [] },
    sortOrder: { type: Number, default: 100, index: true },
    showOnHomepage: { type: Boolean, default: false },
    showInMenu: { type: Boolean, default: true },
    menuOrder: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true },
    seoTitle: { type: String, default: '', trim: true },
    seoDescription: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

export const CategoryModel: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

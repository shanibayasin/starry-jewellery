import mongoose, { Schema, type Document, type Model } from 'mongoose';
import { CATEGORY_AUDIENCES, type CategoryAudience } from '@/types/category';

export interface ICategory extends Document {
  name: string;
  slug: string;
  description: string;
  tagline: string;
  audience: CategoryAudience;
  image: string;
  imagePublicId: string;
  imagePosition?: string;
  isBridalCategory: boolean;
  isJewelleryStyle: boolean;
  parentId?: mongoose.Types.ObjectId | null;
  parentCategorySlug?: string | null;
  subcategories?: string[];
  sortOrder: number;
  showOnHomepage: boolean;
  showInMenu: boolean;
  menuOrder: number;
  isActive: boolean;
  seoTitle: string;
  seoDescription: string;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, minlength: 20, maxlength: 500 },
    tagline: { type: String, default: '', trim: true },
    audience: {
      type: String,
      enum: CATEGORY_AUDIENCES,
      default: 'Women',
    },
    image: {
      type: String,
      required: function (this: ICategory) {
        return this.isActive && this.isJewelleryStyle !== true;
      },
      default: '',
      trim: true,
    },
    imagePublicId: { type: String, default: '', trim: true },
    imagePosition: { type: String, default: 'center center' },
    isBridalCategory: { type: Boolean, default: false, index: true },
    isJewelleryStyle: { type: Boolean, default: false, index: true },
    parentId: { type: Schema.Types.ObjectId, ref: 'Category', default: null, index: true },
    sortOrder: { type: Number, default: 100, min: 1, index: true },
    showOnHomepage: { type: Boolean, default: false },
    showInMenu: { type: Boolean, default: true },
    menuOrder: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true },
    seoTitle: { type: String, default: '', trim: true },
    seoDescription: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

const existingCategoryModel = mongoose.models.Category as Model<ICategory> | undefined;
if (
  existingCategoryModel &&
  (!existingCategoryModel.schema.path('isBridalCategory') ||
    !existingCategoryModel.schema.path('isJewelleryStyle'))
) {
  mongoose.deleteModel('Category');
}

export const CategoryModel: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

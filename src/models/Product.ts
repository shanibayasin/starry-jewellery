import mongoose, { Schema, type Document, type Model } from 'mongoose';
import { MAX_PRODUCT_IMAGE_COUNT } from '@/lib/productImageRules';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: mongoose.Types.ObjectId;
  categorySlug: string;
  categoryLabel: string;
  secondaryCategories: string[];
  collectionSlug: string;
  collectionSlugs: string[];
  subcategory: string;
  subcategories: string[];
  jewelleryTypes: string[];
  bridalStyles: string[];
  weddingEvents: string[];
  colors: string[];
  occasions: string[];
  cloudinaryPublicIds: string[];
  showOnHomepage: boolean;
  gender: 'Women' | 'Men' | 'Girls' | 'Boys' | 'Unisex';
  productType:
    | '22K Gold'
    | '18K Gold'
    | 'Polki & Kundan'
    | 'Diamond & Gemstone'
    | 'Pearl'
    | 'Fashion Jewelry';
  price: number;
  discountPrice?: number | null;
  images: string[];
  imagePosition?: string;
  sku: string;
  stock: number;
  material: string;
  weight: string;
  purityOptions: string[];
  sizeOptions: string[];
  craftsmanshipNotes: string[];
  rating: number;
  reviewCount: number;
  salesRank: number;
  featured: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  newArrivalUntil: Date | null;
  isActive: boolean;
  tag?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    shortDescription: { type: String, default: '' },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    categorySlug: { type: String, required: true, index: true },
    categoryLabel: { type: String, required: true },
    secondaryCategories: { type: [String], default: [] },
    collectionSlug: { type: String, default: 'everyday-fine-gold' },
    collectionSlugs: { type: [String], default: [] },
    subcategory: { type: String, default: '', trim: true },
    subcategories: { type: [String], default: [] },
    jewelleryTypes: { type: [String], default: [] },
    bridalStyles: { type: [String], default: [] },
    weddingEvents: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    occasions: { type: [String], default: [] },
    cloudinaryPublicIds: { type: [String], default: [] },
    showOnHomepage: { type: Boolean, default: true },
    gender: {
      type: String,
      enum: ['Women', 'Men', 'Girls', 'Boys', 'Unisex'],
      required: true,
    },
    productType: {
      type: String,
      enum: [
        '22K Gold',
        '18K Gold',
        'Polki & Kundan',
        'Diamond & Gemstone',
        'Pearl',
        'Fashion Jewelry',
      ],
      default: '22K Gold',
    },
    price: { type: Number, required: true, min: 0.01 },
    discountPrice: { type: Number, default: null },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (images: string[]) => images.length <= MAX_PRODUCT_IMAGE_COUNT,
        message: `A product can have up to ${MAX_PRODUCT_IMAGE_COUNT} images.`,
      },
    },
    imagePosition: { type: String, default: 'center center' },
    sku: { type: String, required: true, unique: true, trim: true },
    stock: { type: Number, required: true, min: 0, default: 5 },
    material: { type: String, required: true, trim: true },
    weight: { type: String, required: true, trim: true },
    purityOptions: { type: [String], default: ['22K Yellow Gold'] },
    sizeOptions: { type: [String], default: ['Standard'] },
    craftsmanshipNotes: { type: [String], default: [] },
    rating: { type: Number, default: 4.9, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    salesRank: { type: Number, default: 50 },
    featured: { type: Boolean, default: false, index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    isBestSeller: { type: Boolean, default: false, index: true },
    isNewArrival: { type: Boolean, default: false, index: true },
    newArrivalUntil: { type: Date, default: null },
    isActive: { type: Boolean, default: true, index: true },
    tag: { type: String, default: '' },
  },
  { timestamps: true }
);

ProductSchema.index({ name: 'text', description: 'text', categoryLabel: 'text', material: 'text' });

const existingProductModel = mongoose.models.Product as Model<IProduct> | undefined;
if (existingProductModel && !existingProductModel.schema.path('bridalStyles')) {
  mongoose.deleteModel('Product');
}

export const ProductModel: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

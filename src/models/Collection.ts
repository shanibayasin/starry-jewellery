import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ICollection extends Document {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  productIds: mongoose.Types.ObjectId[];
  displayOrder: number;
  isActive: boolean;
  featuredOnHome: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CollectionSchema = new Schema<ICollection>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    subtitle: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    image: { type: String, required: true, trim: true },
    productIds: { type: [Schema.Types.ObjectId], ref: 'Product', default: [] },
    displayOrder: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true, index: true },
    featuredOnHome: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CollectionModel: Model<ICollection> =
  mongoose.models.Collection || mongoose.model<ICollection>('Collection', CollectionSchema);

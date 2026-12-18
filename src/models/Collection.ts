import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ICollection extends Document {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  cloudinaryPublicId: string;
  productIds: mongoose.Types.ObjectId[];
  displayOrder: number;
  isActive: boolean;
  featuredOnHome: boolean;
  isBridalCollection: boolean;
  isWeddingOccasion: boolean;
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
    cloudinaryPublicId: { type: String, default: '', trim: true },
    productIds: { type: [Schema.Types.ObjectId], ref: 'Product', default: [] },
    displayOrder: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true, index: true },
    featuredOnHome: { type: Boolean, default: true },
    isBridalCollection: { type: Boolean, default: false, index: true },
    isWeddingOccasion: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

const existingCollectionModel = mongoose.models.Collection as Model<ICollection> | undefined;
if (
  existingCollectionModel &&
  (!existingCollectionModel.schema.path('cloudinaryPublicId') ||
    !existingCollectionModel.schema.path('isBridalCollection') ||
    !existingCollectionModel.schema.path('isWeddingOccasion'))
) {
  mongoose.deleteModel('Collection');
}

export const CollectionModel: Model<ICollection> =
  mongoose.models.Collection || mongoose.model<ICollection>('Collection', CollectionSchema);

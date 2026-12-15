import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IReview extends Document {
  product: mongoose.Types.ObjectId;
  productName: string;
  user?: mongoose.Types.ObjectId | null;
  customerName: string;
  city: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  isRejected: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
    productName: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    customerName: { type: String, required: true, trim: true },
    city: { type: String, default: 'Lahore', trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    isApproved: { type: Boolean, default: true },
    isRejected: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ReviewModel: Model<IReview> =
  mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);

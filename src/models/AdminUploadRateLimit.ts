import mongoose, { Schema, type Model } from 'mongoose';

interface IAdminUploadRateLimit {
  _id: string;
  count: number;
  expiresAt: Date;
}

const AdminUploadRateLimitSchema = new Schema<IAdminUploadRateLimit>(
  {
    _id: { type: String, required: true },
    count: { type: Number, required: true, default: 0 },
    expiresAt: { type: Date, required: true },
  },
  { versionKey: false }
);

AdminUploadRateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AdminUploadRateLimitModel: Model<IAdminUploadRateLimit> =
  mongoose.models.AdminUploadRateLimit ||
  mongoose.model<IAdminUploadRateLimit>('AdminUploadRateLimit', AdminUploadRateLimitSchema);

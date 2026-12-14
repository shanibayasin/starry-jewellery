import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type { MenuLinkKind } from '@/types/menu';

export interface IMenuLink extends Document {
  kind: MenuLinkKind;
  label: string;
  href: string;
  groupLabel: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MenuLinkSchema = new Schema<IMenuLink>(
  {
    kind: { type: String, enum: ['quick', 'footer'], required: true, index: true },
    label: { type: String, required: true, trim: true, maxlength: 80 },
    href: { type: String, required: true, trim: true, maxlength: 2048 },
    groupLabel: { type: String, default: '', trim: true, maxlength: 60 },
    sortOrder: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

MenuLinkSchema.index({ kind: 1, groupLabel: 1, sortOrder: 1 });

export const MenuLinkModel: Model<IMenuLink> =
  mongoose.models.MenuLink || mongoose.model<IMenuLink>('MenuLink', MenuLinkSchema);

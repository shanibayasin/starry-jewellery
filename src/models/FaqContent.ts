import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type { FaqAnswerLink, FaqCategory, FaqQuestion } from '@/types/faq';

interface IFaqContent extends Document {
  key: string;
  title: string;
  subtitle: string;
  categories: FaqCategory[];
  questions: FaqQuestion[];
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<FaqCategory>(
  {
    id: { type: String, required: true, trim: true, maxlength: 80 },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    displayOrder: { type: Number, required: true, min: 0, max: 9999 },
    isActive: { type: Boolean, default: true },
  },
  { _id: false }
);

const AnswerLinkSchema = new Schema<FaqAnswerLink>(
  {
    label: { type: String, required: true, trim: true, maxlength: 80 },
    href: { type: String, required: true, trim: true, maxlength: 300 },
  },
  { _id: false }
);

const QuestionSchema = new Schema<FaqQuestion>(
  {
    id: { type: String, required: true, trim: true, maxlength: 80 },
    categoryId: { type: String, required: true, trim: true, maxlength: 80 },
    question: { type: String, required: true, trim: true, maxlength: 240 },
    answer: { type: String, required: true, trim: true, maxlength: 5000 },
    links: { type: [AnswerLinkSchema], default: [] },
    displayOrder: { type: Number, required: true, min: 0, max: 9999 },
    isActive: { type: Boolean, default: true, index: true },
    needsConfiguration: { type: Boolean, default: false },
  },
  { _id: false }
);

const FaqContentSchema = new Schema<IFaqContent>(
  {
    key: { type: String, required: true, unique: true, default: 'help-center' },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    subtitle: { type: String, required: true, trim: true, maxlength: 240 },
    categories: { type: [CategorySchema], default: [] },
    questions: { type: [QuestionSchema], default: [] },
  },
  { timestamps: true }
);

export const FaqContentModel: Model<IFaqContent> =
  mongoose.models.FaqContent ||
  mongoose.model<IFaqContent>('FaqContent', FaqContentSchema);

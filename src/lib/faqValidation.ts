import { z } from 'zod';
import { FAQ_LINK_OPTIONS } from '@/data/faqLinkOptions';

const idSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/, 'IDs may only contain letters, numbers, dashes, and underscores.');

const linkSchema = z
  .object({
    label: z.string().trim().min(1).max(80),
    href: z.enum(FAQ_LINK_OPTIONS.map((link) => link.href) as [string, ...string[]]),
  })
  .strict();

const categorySchema = z
  .object({
    id: idSchema,
    name: z.string().trim().min(1).max(100),
    displayOrder: z.coerce.number().int().min(0).max(9999),
    isActive: z.boolean(),
  })
  .strict();

const questionSchema = z
  .object({
    id: idSchema,
    categoryId: idSchema,
    question: z.string().trim().min(1).max(240),
    answer: z.string().trim().min(1).max(5000),
    links: z.array(linkSchema).max(8),
    displayOrder: z.coerce.number().int().min(0).max(9999),
    isActive: z.boolean(),
    needsConfiguration: z.boolean(),
  })
  .strict();

export const faqContentSchema = z
  .object({
    title: z.string().trim().min(1).max(120),
    subtitle: z.string().trim().min(1).max(240),
    categories: z.array(categorySchema).min(1).max(30),
    questions: z.array(questionSchema).max(300),
  })
  .strict()
  .superRefine((content, context) => {
    const categoryIds = new Set<string>();
    const categoryNames = new Set<string>();
    content.categories.forEach((category, index) => {
      if (categoryIds.has(category.id)) {
        context.addIssue({
          code: 'custom',
          path: ['categories', index, 'id'],
          message: 'Category IDs must be unique.',
        });
      }
      categoryIds.add(category.id);
      const normalizedName = category.name.toLocaleLowerCase();
      if (categoryNames.has(normalizedName)) {
        context.addIssue({
          code: 'custom',
          path: ['categories', index, 'name'],
          message: 'Category names must be unique.',
        });
      }
      categoryNames.add(normalizedName);
    });

    const questionIds = new Set<string>();
    content.questions.forEach((question, index) => {
      if (questionIds.has(question.id)) {
        context.addIssue({
          code: 'custom',
          path: ['questions', index, 'id'],
          message: 'Question IDs must be unique.',
        });
      }
      questionIds.add(question.id);
      if (!categoryIds.has(question.categoryId)) {
        context.addIssue({
          code: 'custom',
          path: ['questions', index, 'categoryId'],
          message: 'Every question must belong to an existing category.',
        });
      }
    });
  });

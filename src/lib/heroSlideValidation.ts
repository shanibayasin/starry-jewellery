import { z } from 'zod';
import { isSafeImageUrl } from '@/lib/validators';

const imageSchema = z.string().trim().min(1).refine(isSafeImageUrl, 'Enter a valid image URL.');
const optionalImageSchema = z
  .string()
  .trim()
  .refine((value) => value === '' || isSafeImageUrl(value), 'Enter a valid image URL.');
const imagePublicIdSchema = z.string().trim().max(255);
const imagePositionSchema = z.string().trim().max(40);
const imageScaleSchema = z.coerce.number().int().min(100).max(150);
const displayDimensionSchema = z.coerce.number().int().min(100).max(8192);

function validateAreaRatios(
  slide: {
    desktopWidth?: number;
    desktopHeight?: number;
    mobileWidth?: number;
    mobileHeight?: number;
  },
  context: z.RefinementCtx
) {
  const aspectRatios = [
    { width: slide.desktopWidth, height: slide.desktopHeight, path: 'desktopWidth' },
    { width: slide.mobileWidth, height: slide.mobileHeight, path: 'mobileWidth' },
  ];
  for (const { width, height, path } of aspectRatios) {
    if ((width === undefined) !== (height === undefined)) {
      context.addIssue({
        code: 'custom',
        path: [path],
        message: 'Provide both width and height for each display area.',
      });
      continue;
    }
    if (width === undefined || height === undefined) continue;
    const ratio = width / height;
    if (ratio < 0.25 || ratio > 4) {
      context.addIssue({
        code: 'custom',
        path: [path],
        message: 'Image area aspect ratio must be between 1:4 and 4:1.',
      });
    }
  }
}

export const heroSlideInputSchema = z
  .object({
    image: imageSchema,
    imagePublicId: imagePublicIdSchema.optional().default(''),
    imagePosition: imagePositionSchema.optional().default('center center'),
    mobileImage: optionalImageSchema.optional().default(''),
    mobileImagePublicId: imagePublicIdSchema.optional().default(''),
    mobileImagePosition: imagePositionSchema.optional().default('center center'),
    imageScale: imageScaleSchema.optional().default(100),
    desktopWidth: displayDimensionSchema.default(1600),
    desktopHeight: displayDimensionSchema.default(900),
    mobileWidth: displayDimensionSchema.default(400),
    mobileHeight: displayDimensionSchema.default(225),
    sortOrder: z.number().int().min(0).max(999999).optional(),
    isActive: z.boolean().optional(),
  })
  .superRefine(validateAreaRatios);

export const heroSlideUpdateSchema = z
  .object({
    image: imageSchema.optional(),
    imagePublicId: imagePublicIdSchema.optional(),
    imagePosition: imagePositionSchema.optional(),
    mobileImage: optionalImageSchema.optional(),
    mobileImagePublicId: imagePublicIdSchema.optional(),
    mobileImagePosition: imagePositionSchema.optional(),
    imageScale: imageScaleSchema.optional(),
    desktopWidth: displayDimensionSchema.optional(),
    desktopHeight: displayDimensionSchema.optional(),
    mobileWidth: displayDimensionSchema.optional(),
    mobileHeight: displayDimensionSchema.optional(),
    sortOrder: z.number().int().min(0).max(999999).optional(),
    isActive: z.boolean().optional(),
  })
  .superRefine(validateAreaRatios);

export const heroSlideReorderSchema = z.object({
  slideIds: z.array(z.string().regex(/^[a-f\d]{24}$/i)).max(500),
});

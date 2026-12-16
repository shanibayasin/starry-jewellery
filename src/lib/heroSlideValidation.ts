import { z } from 'zod';
import { isSafeImageUrl } from '@/lib/validators';

export const heroSlideInputSchema = z.object({
  image: z.string().trim().min(1).refine(isSafeImageUrl, 'Enter a valid image URL.'),
  imagePublicId: z.string().trim().max(255).optional().default(''),
  imagePosition: z.string().trim().max(40).optional().default('center center'),
  imageScale: z.coerce.number().int().min(100).max(150).optional().default(100),
  sortOrder: z.number().int().min(0).max(999999).optional(),
  isActive: z.boolean().optional(),
});

export const heroSlideUpdateSchema = heroSlideInputSchema.partial();

export const heroSlideReorderSchema = z.object({
  slideIds: z.array(z.string().regex(/^[a-f\d]{24}$/i)).max(500),
});

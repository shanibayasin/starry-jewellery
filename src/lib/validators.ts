import { z } from 'zod';
import { CATEGORY_AUDIENCES } from '@/types/category';

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.startsWith('/images/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isCategoryCloudinaryImageUrl(value: string): boolean {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim().toLowerCase();
  if (!cloudName) return false;

  try {
    const url = new URL(value.trim());
    const pathPrefix = `/${cloudName}/image/upload/`;
    return (
      url.protocol === 'https:' &&
      url.hostname === 'res.cloudinary.com' &&
      !url.username &&
      !url.password &&
      !url.port &&
      url.pathname.toLowerCase().startsWith(pathPrefix) &&
      url.pathname.length > pathPrefix.length
    );
  } catch {
    return false;
  }
}

const safeImageSchema = z
  .string()
  .trim()
  .min(1)
  .refine(isSafeImageUrl, 'Image URL must be an https://, http://, or /images/ path');

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100),
  city: z.string().trim().min(2).max(60).optional().default('Lahore'),
  phone: z.string().trim().max(30).optional().default(''),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional().default(true),
  adminOnly: z.boolean().optional().default(false),
  customerOnly: z.boolean().optional().default(false),
}).refine((credentials) => credentials.adminOnly !== credentials.customerOnly, {
  message: 'Choose a sign-in portal.',
});

export const productInputSchema = z.object({
  name: z.string().trim().min(2, 'Product name is required').max(140),
  slug: z.string().trim().max(160).optional(),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(3000),
  shortDescription: z.string().trim().max(400).optional(),
  category: z.string().trim().min(1, 'Category is required'),
  gender: z.enum(['Women', 'Men', 'Girls', 'Boys', 'Unisex']),
  productType: z
    .enum([
      '22K Gold',
      '18K Gold',
      'Polki & Kundan',
      'Diamond & Gemstone',
      'Pearl',
      'Fashion Jewelry',
    ])
    .optional()
    .default('22K Gold'),
  price: z.coerce.number().finite().positive('Price in PKR must be greater than 0'),
  discountPrice: z.coerce
    .number()
    .finite()
    .nonnegative()
    .optional()
    .nullable(),
  images: z.array(safeImageSchema).min(1, 'At least one product image URL is required'),
  sku: z.string().trim().min(2, 'SKU is required').max(60),
  stock: z.coerce.number().int().min(0, 'Stock cannot be negative'),
  material: z.string().trim().min(2, 'Material is required').max(100),
  weight: z.string().trim().min(1, 'Weight is required').max(50),
  purityOptions: z.array(z.string().trim().min(1)).optional(),
  sizeOptions: z.array(z.string().trim().min(1)).optional(),
  craftsmanshipNotes: z.array(z.string().trim().min(1)).optional(),
  subcategory: z.string().trim().max(100).optional().default(''),
  colors: z.array(z.string().trim().min(1)).optional().default([]),
  occasions: z.array(z.string().trim().min(1)).optional().default([]),
  collectionSlug: z.string().trim().max(160).optional(),
  cloudinaryPublicIds: z.array(z.string().trim().min(1)).optional().default([]),
  showOnHomepage: z.boolean().optional().default(true),
  isBestSeller: z.boolean().optional().default(false),
  featured: z.boolean().optional().default(false),
  isFeatured: z.boolean().optional().default(false),
  isNewArrival: z.boolean().optional().default(false),
  newArrivalUntil: z.coerce.date().nullable().optional(),
  isActive: z.boolean().optional().default(true),
  tag: z.string().trim().max(60).optional(),
});

export const productUpdateSchema = productInputSchema.partial();
export const productFeaturedUpdateSchema = z
  .object({ isFeatured: z.boolean() })
  .strict();

const categoryFields = {
  name: z.string().trim().min(2, 'Category name is required').max(80),
  slug: z.string().trim().max(100).optional(),
  description: z.string().trim().min(20, 'Description must be at least 20 characters.').max(500),
  audience: z.enum(CATEGORY_AUDIENCES).optional().default('Women'),
  image: z.string().trim().optional(),
  imagePosition: z.string().trim().max(40).optional(),
  parentId: z.string().trim().nullable().optional(),
  sortOrder: z.coerce.number().int().min(1).max(999999).optional(),
  showOnHomepage: z.boolean().optional().default(false),
  showInMenu: z.boolean().optional().default(true),
  menuOrder: z.coerce.number().int().min(0).max(999999).optional(),
  isActive: z.boolean().optional().default(true),
  seoTitle: z.string().trim().max(180).optional(),
  seoDescription: z.string().trim().max(320).optional(),
};

export const categoryInputSchema = z
  .object({ ...categoryFields, image: categoryFields.image.default('') })
  .strict()
  .superRefine((category, context) => {
    if (category.isActive && !category.image.trim()) {
      context.addIssue({
        code: 'custom',
        message: 'An image is required before activating a category.',
        path: ['image'],
      });
    } else if (category.image && !isCategoryCloudinaryImageUrl(category.image)) {
      context.addIssue({
        code: 'custom',
        message: 'Category image must be hosted in this store’s Cloudinary account.',
        path: ['image'],
      });
    }
  });

export const categoryUpdateSchema = z
  .object({
    ...categoryFields,
    expectedUpdatedAt: z.string().datetime({ offset: true }),
  })
  .partial()
  .extend({ expectedUpdatedAt: z.string().datetime({ offset: true }) })
  .strict()
  .superRefine((category, context) => {
    if (category.image && !isCategoryCloudinaryImageUrl(category.image)) {
      context.addIssue({
        code: 'custom',
        message: 'Category image must be hosted in this store’s Cloudinary account.',
        path: ['image'],
      });
    }
    if (category.isActive === true && category.image !== undefined && !category.image) {
      context.addIssue({
        code: 'custom',
        message: 'An image is required before activating a category.',
        path: ['image'],
      });
    }
  });

export const orderCreateSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(100),
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  phone: z.string().trim().min(7, 'Valid Pakistan phone number is required').max(30),
  city: z.string().trim().min(2, 'City is required').max(60),
  address: z.string().trim().min(5, 'Street address is required').max(300),
  postalCode: z.string().trim().min(3, 'Postal code is required').max(20),
  paymentMethod: z.enum(['Cash on Delivery', 'Card Payment', 'Bank Transfer']),
  couponCode: z.string().trim().max(40).optional().default(''),
  items: z
    .array(
      z.object({
        productId: z.string().trim().min(1),
        quantity: z.coerce.number().int().min(1).max(20),
        selectedPurity: z.string().trim().min(1).max(80),
        selectedSize: z.string().trim().min(1).max(80),
      })
    )
    .min(1, 'Order must contain at least one item'),
});

export const orderStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']),
});

export const reviewCreateSchema = z.object({
  productId: z.string().trim().min(1),
  customerName: z.string().trim().min(2).max(80),
  city: z.string().trim().min(2).max(60).optional().default('Lahore'),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(5, 'Review comment is too short').max(1000),
});

export const reviewUpdateSchema = z.object({
  isApproved: z.boolean(),
  isRejected: z.boolean().optional().default(false),
});

export const couponInputSchema = z.object({
  code: z.string().trim().min(3).max(32).toUpperCase(),
  description: z.string().trim().max(200).optional().default(''),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.coerce.number().positive(),
  minOrderAmount: z.coerce.number().min(0).optional().default(0),
  maxUses: z.coerce.number().int().min(1).optional().default(500),
  expiresAt: z.string().optional().nullable(),
  isActive: z.boolean().optional().default(true),
});

export const couponUpdateSchema = couponInputSchema.partial();

export const couponValidateSchema = z.object({
  code: z.string().trim().min(1).max(32).toUpperCase(),
  subtotal: z.coerce.number().min(0),
});

export type CategorySlug =
  | 'womens-jewellery'
  | 'mens-jewellery'
  | 'girls-jewellery'
  | 'boys-jewellery'
  | 'rings'
  | 'earrings'
  | 'necklaces'
  | 'bracelets'
  | 'bangles'
  | 'chains'
  | 'mens-rings'
  | 'mens-bracelets'
  | 'pendants'
  | 'cufflinks'
  | 'mens-kada'
  | 'jewelry-sets'
  | 'couple-jewellery'
  | 'gift-collection'
  | (string & {});

export type CollectionSlug =
  | 'royal-heritage-kundan'
  | 'everyday-fine-gold'
  | 'bridal-atelier'
  | 'gentlemen-edit'
  | (string & {});

export type GenderFilter = 'Women' | 'Men' | 'Girls' | 'Boys' | 'Unisex';
import type { CategoryAudience } from '@/types/category';

export type ProductType =
  | '22K Gold'
  | '18K Gold'
  | 'Polki & Kundan'
  | 'Diamond & Gemstone'
  | 'Pearl'
  | 'Fashion Jewelry';

export interface CategoryInfo {
  id?: string;
  slug: CategorySlug;
  name: string;
  description?: string;
  tagline: string;
  audience: CategoryAudience;
  parentId?: string | null;
  parentCategory?: {
    slug: CategorySlug;
    name: string;
  };
  parentCategorySlug?: string | null;
  subcategories?: string[];
  sortOrder?: number;
  showOnHomepage?: boolean;
  showInMenu?: boolean;
  menuOrder?: number;
  image: string;
  imagePublicId?: string;
  imagePosition?: string;
  isBridalCategory?: boolean;
  isJewelleryStyle?: boolean;
  isActive?: boolean;
  productCount?: number;
  childCategoryCount?: number;
  activeProductCount?: number;
  updatedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  pieceCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryId?: string;
  categoryLabel: string;
  secondaryCategories?: CategorySlug[];
  jewelleryTypes?: string[];
  bridalStyles?: string[];
  subcategory?: string;
  subcategories?: string[];
  colors?: string[];
  occasions?: string[];
  weddingEvents?: string[];
  cloudinaryPublicIds?: string[];
  collection: CollectionSlug;
  collectionSlugs?: CollectionSlug[];
  audience: 'her' | 'him' | 'unisex' | 'girls' | 'boys' | 'couple' | 'gift';
  gender: GenderFilter;
  productType: ProductType;
  pricePkr: number;
  oldPricePkr?: number;
  price: number;
  discountPrice?: number | null;
  rating: number;
  reviewCount: number;
  releaseOrder: number;
  salesRank: number;
  image: string;
  gallery: string[];
  images: string[];
  imagePosition?: string;
  sku: string;
  stock: number;
  material: string;
  weight: string;
  weightGrams: string;
  purityOptions: string[];
  sizeOptions: string[];
  shortDescription: string;
  description: string;
  craftsmanshipNotes: string[];
  featured: boolean;
  isFeatured: boolean;
  showOnHomepage?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  newArrivalUntil?: string | null;
  inStock: boolean;
  isActive: boolean;
  tag?: string;
  badge?: 'New' | 'Hot' | 'Sale';
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedPurity: string;
  selectedSize: string;
}

export interface ReviewItem {
  id: string;
  productId?: string;
  customerName: string;
  city: string;
  purchasedItem: string;
  rating: number;
  quote: string;
  date: string;
  isApproved?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  image: string;
  content: string[];
}

export interface OrderSummary {
  orderNumber: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  postalCode?: string;
  paymentMethod: 'Cash on Delivery' | 'Card Payment' | 'Bank Transfer';
  couponCode?: string;
  discountPkr?: number;
  items: CartItem[];
  subtotalPkr: number;
  shippingPkr: number;
  totalPkr: number;
  status?: OrderStatus;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  city?: string;
  phone?: string;
  isActive?: boolean;
  createdAt?: string;
}

export interface CouponRecord {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxUses: number;
  usedCount: number;
  expiresAt?: string | null;
  isActive: boolean;
  createdAt?: string;
}

export interface OrderRecord {
  id: string;
  userId: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  postalCode: string;
  paymentMethod: 'Cash on Delivery' | 'Card Payment' | 'Bank Transfer' | 'Unknown';
  couponCode?: string;
  discountAmount: number;
  subtotal: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  items: Array<{
    productId: string;
    name: string;
    slug: string;
    image: string;
    price: number;
    quantity: number;
    selectedPurity: string;
    selectedSize: string;
  }>;
  createdAt: string;
}

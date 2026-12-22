export type AdminProductStatus = 'Published' | 'Draft';

export interface AdminProductVariation {
  id: string;
  size: string;
  color: string;
  material: string;
}

export interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  categorySlug?: string;
  collectionSlug?: string;
  collectionSlugs?: string[];
  subcategories?: string[];
  jewelleryTypes?: string[];
  weddingEvents?: string[];
  gender?: string;
  subcategory: string;
  description: string;
  images: string[];
  price: number;
  salePrice: number | null;
  stock: number;
  sizes: string[];
  colors: string[];
  material: string;
  variations: AdminProductVariation[];
  tags: string[];
  showOnHomepage?: boolean;
  featured: boolean;
  isFeatured?: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  newArrivalUntil?: string | null;
  onSale: boolean;
  status: AdminProductStatus;
  soldCount: number;
  createdAt: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  audience?: import('@/types/category').CategoryAudience;
  parentId?: string | null;
  parentCategory: string | null;
  subcategories: string[];
  description: string;
  image: string;
  sortOrder: number;
  displayOrder?: number;
  showOnHomepage?: boolean;
  showInMenu?: boolean;
  menuOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  isBridalCategory?: boolean;
  isActive: boolean;
  productCount: number;
  activeProductCount?: number;
  childCategoryCount?: number;
  updatedAt?: string;
}

export interface AdminCollection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  cloudinaryPublicId?: string;
  productIds: string[];
  displayOrder: number;
  isActive: boolean;
  featuredOnHome: boolean;
  isBridalCollection?: boolean;
  isWeddingOccasion?: boolean;
}

export type AdminOrderStatus =
  | 'Pending'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type AdminPaymentStatus = 'Paid' | 'Pending' | 'Refunded';

export interface AdminOrderItem {
  productId: string;
  name: string;
  sku: string;
  image: string;
  quantity: number;
  unitPrice: number;
  variant: string;
}

export interface AdminOrder {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  date: string;
  total: number;
  subtotal: number;
  shippingFee: number;
  paymentMethod: 'COD' | 'JazzCash' | 'Easypaisa' | 'Card / Bank' | 'Unknown';
  paymentStatus: AdminPaymentStatus;
  status: AdminOrderStatus;
  items: AdminOrderItem[];
  notes?: string;
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  joinedDate: string;
  totalOrders: number;
  totalSpending: number;
  status: 'Active' | 'Inactive' | 'VIP';
  ordersLinkedByEmail?: boolean;
}

export interface AdminCoupon {
  id: string;
  code: string;
  description?: string;
  discountType: 'Percentage' | 'Fixed';
  discountValue: number;
  minOrderAmount: number;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
}

export type AdminReviewStatus = 'Approved' | 'Pending' | 'Rejected';

export interface AdminReview {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  customerName: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
  status: AdminReviewStatus;
}

export interface AdminPromoBanner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaLink: string;
  image: string;
  imagePublicId?: string;
  active: boolean;
}

export type HomepageSectionKey =
  | 'categories'
  | 'newArrivals'
  | 'promoBanners'
  | 'bestSellers'
  | 'testimonials';

export interface AdminHomepageConfig {
  announcementBarEnabled: boolean;
  announcementBarText: string;
  promoBanners: AdminPromoBanner[];
  showCategories: boolean;
  categoriesEyebrow: string;
  categoriesTitle: string;
  featuredCategoryIds: string[];
  showNewArrivals: boolean;
  newArrivalsTitle: string;
  showBestSellers: boolean;
  bestSellersTitle: string;
  bestSellersLinkText: string;
  bestSellersLinkHref: string;
  showFeaturedProducts: boolean;
  featuredProductsTitle: string;
  showSaleBanner: boolean;
  saleHeading: string;
  showTestimonials: boolean;
  testimonialsTitle: string;
  showNewsletter: boolean;
  newsletterTitle: string;
  newsletterSubtitle: string;
  sectionOrder: HomepageSectionKey[];
  footerTagline: string;
  footerCopyrightText: string;
  footerOriginNote: string;
}

export type HomepageCategorySettings = Pick<
  AdminHomepageConfig,
  'showCategories' | 'categoriesEyebrow' | 'categoriesTitle' | 'featuredCategoryIds'
>;

export interface AdminContentPage {
  id: string;
  slug: string;
  title: string;
  metaDescription: string;
  body: string;
  status: 'Published' | 'Draft';
  updatedAt: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  type: 'order' | 'stock' | 'review';
  read: boolean;
  href: string;
}

export interface AdminSettings {
  general: {
    storeName: string;
    contactEmail: string;
    phoneNumber: string;
    address: string;
    currency: string;
    logoUrl: string;
  };
  store: {
    description: string;
    instagram: string;
    facebook: string;
    tiktok: string;
    youtube: string;
    storeStatus: 'Live' | 'Maintenance';
  };
  shipping: {
    standardChargePkr: number;
    freeShippingThresholdPkr: number;
    estimatedDays: string;
    zones: { name: string; feePkr: number; enabled: boolean }[];
  };
  payment: {
    codEnabled: boolean;
    bankTransferEnabled: boolean;
    bankDetails: string;
    jazzCashEnabled: boolean;
    easypaisaEnabled: boolean;
    cardGatewayEnabled: boolean;
    merchantId: string;
  };
  tax: {
    taxEnabled: boolean;
    taxPercentage: number;
    pricesIncludeTax: boolean;
    taxLabel: string;
  };
  notifications: {
    newOrderAlerts: boolean;
    lowStockAlerts: boolean;
    lowStockThreshold: number;
    customerOrderConfirmation: boolean;
    customerDispatchUpdates: boolean;
  };
  security: {
    adminName: string;
    adminEmail: string;
    role: string;
    twoFactorEnabled: boolean;
    sessionTimeoutMinutes: number;
  };
}

export interface StorefrontCmsSnapshot {
  products: AdminProduct[];
  categories: AdminCategory[];
  collections: AdminCollection[];
  reviews: AdminReview[];
  coupons: AdminCoupon[];
  homepageConfig: AdminHomepageConfig;
  contentPages: AdminContentPage[];
  settings: AdminSettings;
  updatedAt: string;
}

'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { slugify } from '@/lib/validators';
import { getApiErrorMessage } from '@/lib/apiErrorMessage';
import { dispatchCategorySync } from '@/lib/categorySync';
import {
  isStorefrontJewelryProduct,
} from '@/lib/catalogRules';
import {
  INITIAL_ADMIN_COLLECTIONS,
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ADMIN_PRODUCTS,
  INITIAL_ADMIN_SETTINGS,
  INITIAL_CONTENT_PAGES,
  INITIAL_HOMEPAGE_CONFIG,
} from '@/data/adminMockData';
import {
  CMS_SYNC_EVENT,
  loadCmsSnapshot,
  resetCmsSnapshot,
  saveCmsSnapshot,
} from '@/lib/storefrontSync';
import { isCategoryFeatured, removeFeaturedCategory } from '@/lib/categorySelection';
import type {
  AdminCategory,
  AdminCollection,
  AdminContentPage,
  AdminCoupon,
  AdminCustomer,
  AdminHomepageConfig,
  AdminNotification,
  AdminOrder,
  AdminOrderStatus,
  AdminProduct,
  AdminReview,
  AdminReviewStatus,
  AdminSettings,
  HomepageCategorySettings,
} from '@/types/admin';
import type { CategoryInfo, OrderRecord, Product as StoreProduct } from '@/types/store';

interface AdminToast {
  id: number;
  text: string;
  tone?: 'success' | 'warning';
}

interface ConfirmDialogState {
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
}

interface AdminCategoryListResponse {
  categories: CategoryInfo[];
  source: 'mongodb' | 'static';
}

interface AdminProductListResponse {
  products: StoreProduct[];
  totalPages: number;
  source: 'mongodb' | 'static';
}

interface AdminReviewListResponse {
  reviews: AdminReview[];
}

interface AdminCustomerListResponse {
  customers: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    city?: string;
    phone?: string;
    address?: string;
    isActive: boolean;
    orderCount: number;
    totalSpentPkr: number;
    ordersLinkedByEmail?: boolean;
    createdAt?: string;
  }>;
}

interface AdminCouponApiRecord {
  id: string;
  code: string;
  description?: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxUses: number;
  usedCount: number;
  expiresAt?: string | null;
  isActive: boolean;
}

function toAdminCoupon(coupon: AdminCouponApiRecord): AdminCoupon {
  const expiresAt = coupon.expiresAt ? new Date(coupon.expiresAt) : null;
  return {
    id: coupon.id,
    code: coupon.code,
    description: coupon.description ?? '',
    discountType: coupon.discountType === 'fixed' ? 'Fixed' : 'Percentage',
    discountValue: coupon.discountValue,
    minOrderAmount: coupon.minOrderAmount,
    expiryDate:
      expiresAt && Number.isFinite(expiresAt.getTime())
        ? expiresAt.toISOString().slice(0, 10)
        : '',
    usageLimit: coupon.maxUses,
    usedCount: coupon.usedCount,
    isActive: coupon.isActive,
  };
}

function toCouponApiInput(coupon: Omit<AdminCoupon, 'id' | 'usedCount'>) {
  return {
    code: coupon.code,
    description: coupon.description ?? '',
    discountType: coupon.discountType === 'Fixed' ? 'fixed' : 'percentage',
    discountValue: coupon.discountValue,
    minOrderAmount: coupon.minOrderAmount,
    maxUses: coupon.usageLimit,
    expiresAt: coupon.expiryDate
      ? new Date(`${coupon.expiryDate}T23:59:59.999Z`).toISOString()
      : null,
    isActive: coupon.isActive,
  };
}

function toAdminOrder(order: OrderRecord): AdminOrder {
  const statuses: Record<OrderRecord['status'], AdminOrderStatus> = {
    pending: 'Pending',
    confirmed: 'Processing',
    processing: 'Processing',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };
  const paymentMethods: Record<OrderRecord['paymentMethod'], AdminOrder['paymentMethod']> = {
    'Cash on Delivery': 'COD',
    'Card Payment': 'Card / Bank',
    'Bank Transfer': 'Card / Bank',
    Unknown: 'Unknown',
  };
  return {
    id: order.id,
    customerId: order.userId,
    customerName: order.customerName,
    customerEmail: order.email,
    customerPhone: order.phone,
    shippingAddress: order.address,
    city: order.city,
    date: order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-PK') : '',
    total: order.total,
    subtotal: order.subtotal,
    shippingFee: order.shippingCost,
    paymentMethod: paymentMethods[order.paymentMethod],
    paymentStatus: 'Pending',
    status: statuses[order.status],
    items: order.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      sku: '',
      image: item.image,
      quantity: item.quantity,
      unitPrice: item.price,
      variant: [item.selectedPurity, item.selectedSize].filter(Boolean).join(' • '),
    })),
  };
}

async function readApiResponse<T>(response: Response, fallback: string): Promise<T> {
  let data: (T & { error?: string; fieldErrors?: Record<string, unknown> }) | undefined;
  try {
    data = (await response.json()) as T & {
      error?: string;
      fieldErrors?: Record<string, unknown>;
    };
  } catch {
    if (!response.ok) {
      throw new Error(`${fallback} (HTTP ${response.status}).`);
    }
    throw new Error('The server returned an invalid response.');
  }
  if (!response.ok) {
    throw new Error(getApiErrorMessage(data, `${fallback} (HTTP ${response.status}).`));
  }
  return data;
}

async function saveHomepageCategorySettings(
  settings: HomepageCategorySettings
): Promise<HomepageCategorySettings> {
  const response = await fetch('/api/admin/homepage-categories', {
    method: 'PUT',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  const result = await readApiResponse<{ settings: HomepageCategorySettings }>(
    response,
    'Could not save homepage category settings to MongoDB.'
  );
  return result.settings;
}

function toAdminCategory(
  category: CategoryInfo,
  displayOrder: number,
  knownCategories: Pick<CategoryInfo, 'slug' | 'name'>[] = []
): AdminCategory {
  const parentName =
    category.parentCategory?.name ??
    knownCategories.find((candidate) => candidate.slug === category.parentCategorySlug)?.name ??
    null;

  return {
    id: category.id ?? category.slug,
    name: category.name,
    slug: category.slug,
    audience: category.audience,
    parentId: category.parentId ?? null,
    parentCategory: parentName,
    subcategories: category.subcategories ?? [],
    description: category.description ?? category.tagline,
    image: category.image,
    sortOrder: category.sortOrder ?? displayOrder,
    showOnHomepage: category.showOnHomepage === true,
    showInMenu: category.showInMenu !== false,
    menuOrder: category.menuOrder,
    seoTitle: category.seoTitle ?? '',
    seoDescription: category.seoDescription ?? '',
    isActive: category.isActive === true,
    productCount: category.productCount ?? 0,
    activeProductCount: category.activeProductCount ?? category.productCount ?? 0,
    childCategoryCount: category.childCategoryCount ?? 0,
    updatedAt: category.updatedAt ?? new Date(0).toISOString(),
  };
}

function toAdminProduct(product: StoreProduct): AdminProduct {
  const sizes = product.sizeOptions ?? ['Standard'];
  const colors = product.colors?.length ? product.colors : product.purityOptions;

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    sku: product.sku,
    category: product.categoryLabel || product.category,
    categorySlug: product.category,
    collectionSlug: product.collection,
    collectionSlugs: product.collectionSlugs ?? [product.collection],
    subcategories: product.subcategories ?? (product.subcategory ? [product.subcategory] : []),
    jewelleryTypes: product.jewelleryTypes ?? [product.category],
    weddingEvents: product.weddingEvents ?? [],
    gender: product.gender,
    subcategory: product.subcategory ?? '',
    description: product.description,
    images: product.images.length > 0 ? product.images : [product.image],
    price: product.price,
    salePrice: product.discountPrice ?? null,
    stock: product.stock,
    sizes,
    colors,
    material: product.material,
    variations: sizes.map((size, index) => ({
      id: `${product.id}-variation-${index}`,
      size,
      color: colors[index] ?? colors[0] ?? '',
      material: product.material,
    })),
    tags: [
      ...new Set([
        ...(product.occasions ?? []),
        ...(product.tag ? [product.tag] : []),
      ]),
    ],
    showOnHomepage: product.showOnHomepage ?? product.featured,
    featured: product.featured,
    isFeatured: product.isFeatured ?? false,
    bestSeller: product.isBestSeller ?? false,
    newArrival: product.isNewArrival ?? false,
    newArrivalUntil: product.newArrivalUntil ?? null,
    onSale: Boolean(
      product.discountPrice !== null &&
        product.discountPrice !== undefined &&
        product.discountPrice > 0 &&
        product.discountPrice < product.price
    ),
    status:
      product.isActive &&
      isStorefrontJewelryProduct(product.gender, product.category, new Set([product.category]))
        ? 'Published'
        : 'Draft',
    soldCount: product.salesRank,
    createdAt: product.createdAt ?? new Date().toISOString().slice(0, 10),
  };
}

function notifyStorefrontCatalogChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CMS_SYNC_EVENT));
  }
}

interface AdminContextValue {
  isAuthenticated: boolean;
  authReady: boolean;
  login: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  logout: () => Promise<void>;

  products: AdminProduct[];
  addProduct: (product: Omit<AdminProduct, 'id' | 'createdAt' | 'soldCount'>) => Promise<AdminProduct>;
  updateProduct: (id: string, updates: Partial<AdminProduct>) => Promise<void>;
  setProductFeatured: (id: string, isFeatured: boolean) => Promise<void>;
  deleteProduct: (id: string) => void;
  updateProductStock: (id: string, stock: number) => void;

  categories: AdminCategory[];
  categoriesLoading: boolean;
  categoriesError: string | null;
  refreshCategories: () => Promise<void>;
  addCategory: (
    category: Pick<
      AdminCategory,
      'name' | 'slug' | 'audience' | 'parentId' | 'description' | 'image' | 'isActive' |
      'showOnHomepage' | 'showInMenu' | 'menuOrder' | 'seoTitle' | 'seoDescription'
    >
  ) => Promise<AdminCategory>;
  updateCategory: (id: string, updates: Partial<AdminCategory>) => Promise<void>;
  deleteCategory: (id: string) => void;
  reorderCategory: (id: string, direction: 'up' | 'down') => Promise<void>;

  collections: AdminCollection[];
  addCollection: (collection: Omit<AdminCollection, 'id' | 'displayOrder'>) => Promise<AdminCollection>;
  updateCollection: (id: string, updates: Partial<AdminCollection>) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
  reorderCollection: (id: string, direction: 'up' | 'down') => void;

  orders: AdminOrder[];
  updateOrderStatus: (id: string, status: AdminOrderStatus) => void;

  customers: AdminCustomer[];

  coupons: AdminCoupon[];
  addCoupon: (coupon: Omit<AdminCoupon, 'id' | 'usedCount'>) => void;
  updateCoupon: (id: string, updates: Partial<AdminCoupon>) => void;
  deleteCoupon: (id: string) => void;

  reviews: AdminReview[];
  updateReviewStatus: (id: string, status: AdminReviewStatus) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;

  homepageConfig: AdminHomepageConfig;
  updateHomepageConfig: (updates: Partial<AdminHomepageConfig>) => Promise<void>;

  contentPages: AdminContentPage[];
  updateContentPage: (id: string, updates: Partial<AdminContentPage>) => void;

  settings: AdminSettings;
  updateSettings: <K extends keyof AdminSettings>(section: K, values: AdminSettings[K]) => void;

  notifications: AdminNotification[];
  markAllNotificationsRead: () => void;

  resetStorefrontDefaults: () => void;

  toasts: AdminToast[];
  notify: (text: string, tone?: 'success' | 'warning') => void;

  confirmDialog: ConfirmDialogState | null;
  openConfirm: (dialog: ConfirmDialogState) => void;
  closeConfirm: () => void;
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_ADMIN_PRODUCTS);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [collections, setCollections] = useState<AdminCollection[]>(INITIAL_ADMIN_COLLECTIONS);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [coupons, setCoupons] = useState<AdminCoupon[]>([]);
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [homepageConfig, setHomepageConfig] =
    useState<AdminHomepageConfig>(INITIAL_HOMEPAGE_CONFIG);
  const [contentPages, setContentPages] =
    useState<AdminContentPage[]>(INITIAL_CONTENT_PAGES);
  const [settings, setSettings] = useState<AdminSettings>(INITIAL_ADMIN_SETTINGS);
  const [notifications, setNotifications] = useState<AdminNotification[]>(
    INITIAL_ADMIN_NOTIFICATIONS
  );

  const cmsHydratedRef = useRef(false);
  const [toasts, setToasts] = useState<AdminToast[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);

  const notify = useCallback((text: string, tone: 'success' | 'warning' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    }
  }, []);

  const loadAdminCatalog = useCallback(async () => {
    setCategoriesLoading(true);
    setCategoriesError(null);
    let categoryData: AdminCategoryListResponse;
    try {
      const categoryResponse = await fetch('/api/categories?includeInactive=true&scope=general', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      categoryData = await readApiResponse<AdminCategoryListResponse>(
        categoryResponse,
        'Could not load categories from MongoDB.'
      );
      if (categoryData.source !== 'mongodb') {
        throw new Error('Admin categories are not connected to MongoDB.');
      }
      setCategories(
        categoryData.categories.map((category, index) =>
          toAdminCategory(category, index + 1, categoryData.categories)
        )
      );
      setCategoriesLoading(false);
    } catch (error) {
      setCategoriesError(error instanceof Error ? error.message : 'Could not load categories.');
      setCategoriesLoading(false);
      throw error;
    }

    const collectionResponse = await fetch('/api/collections?includeInactive=true&kind=general', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const collectionData = await readApiResponse<{
      collections: Array<{
        id: string;
        name: string;
        slug: string;
        subtitle: string;
        description: string;
        image: string;
        cloudinaryPublicId: string;
        productIds: string[];
        displayOrder: number;
        isActive: boolean;
        featuredOnHome: boolean;
        isBridalCollection: boolean;
        isWeddingOccasion: boolean;
      }>;
      source: 'mongodb' | 'static';
    }>(collectionResponse, 'Could not load collections from MongoDB.');
    if (collectionData.source !== 'mongodb') {
      throw new Error('Admin collections are not connected to MongoDB.');
    }

    const firstPageResponse = await fetch(
      '/api/products?includeInactive=true&scope=general&limit=100&page=1',
      { cache: 'no-store', credentials: 'same-origin' }
    );
    const firstPage = await readApiResponse<AdminProductListResponse>(
      firstPageResponse,
      'Could not load products from MongoDB.'
    );
    if (firstPage.source !== 'mongodb') {
      throw new Error('Admin products are not connected to MongoDB.');
    }

    const mongoProducts = [...firstPage.products];
    for (let page = 2; page <= firstPage.totalPages; page++) {
      const response = await fetch(
        `/api/products?includeInactive=true&scope=general&limit=100&page=${page}`,
        { cache: 'no-store', credentials: 'same-origin' }
      );
      const result = await readApiResponse<AdminProductListResponse>(
        response,
        `Could not load MongoDB product page ${page}.`
      );
      if (result.source !== 'mongodb') {
        throw new Error('Admin products are not connected to MongoDB.');
      }
      mongoProducts.push(...result.products);
    }

    setProducts(mongoProducts.map(toAdminProduct));
    setCollections(collectionData.collections.map((collection) => ({ ...collection })));
  }, []);

  const refreshCategories = useCallback(async () => {
    await loadAdminCatalog();
  }, [loadAdminCatalog]);

  const loadAdminReviews = useCallback(async () => {
    const response = await fetch('/api/admin/reviews', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const data = await readApiResponse<AdminReviewListResponse>(
      response,
      'Could not load reviews from MongoDB.'
    );
    setReviews(data.reviews);
  }, []);

  const loadAdminOrders = useCallback(async () => {
    const response = await fetch('/api/orders', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const data = await readApiResponse<{ orders: OrderRecord[] }>(
      response,
      'Could not load orders from MongoDB.'
    );
    setOrders(data.orders.map(toAdminOrder));
  }, []);

  const loadAdminCustomers = useCallback(async () => {
    const response = await fetch('/api/admin/customers', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const data = await readApiResponse<AdminCustomerListResponse>(
      response,
      'Could not load customers from MongoDB.'
    );
    setCustomers(
      data.customers
        .filter((customer) => customer.role === 'customer')
        .map((customer) => ({
          id: customer.id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone ?? '',
          city: customer.city ?? '',
          address: customer.address ?? '',
          joinedDate: customer.createdAt
            ? new Date(customer.createdAt).toLocaleDateString('en-PK')
            : '',
          totalOrders: customer.orderCount,
          totalSpending: customer.totalSpentPkr,
          status: customer.isActive ? 'Active' : 'Inactive',
          ordersLinkedByEmail: customer.ordersLinkedByEmail,
        }))
    );
  }, []);

  const loadAdminCoupons = useCallback(async () => {
    const response = await fetch('/api/coupons', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const data = await readApiResponse<{ coupons: AdminCouponApiRecord[] }>(
      response,
      'Could not load coupons from MongoDB.'
    );
    setCoupons(data.coupons.map(toAdminCoupon));
  }, []);

  useEffect(() => {
    try {
      const snap = loadCmsSnapshot();
      setProducts(snap.products);
      setCategories([]);
      setCollections([...snap.collections].sort((a, b) => a.displayOrder - b.displayOrder));
      setHomepageConfig(snap.homepageConfig);
      setContentPages(snap.contentPages);
      setSettings(snap.settings);
    } catch {
      // Ignore storage failures
    }
    cmsHydratedRef.current = true;

    void fetch('/api/homepage-categories', { cache: 'no-store' })
      .then((response) =>
        readApiResponse<{ settings: HomepageCategorySettings }>(
          response,
          'Could not load homepage category settings from MongoDB.'
        )
      )
      .then(({ settings }) => {
        setHomepageConfig((previous) => ({ ...previous, ...settings }));
      })
      .catch((error: unknown) => {
        console.error('Failed to load MongoDB homepage category settings.', error);
      });

    void (async () => {
      try {
        const response = await fetch('/api/auth/me?portal=admin', {
          cache: 'no-store',
          credentials: 'same-origin',
        });
        const data = await readApiResponse<{
          user?: { email: string; name: string; role: string } | null;
        }>(response, 'Unable to verify administrator session.');
        const admin = data.user?.role === 'admin' ? data.user : null;
        setIsAuthenticated(Boolean(admin));
        if (admin) {
          setSettings((prev) => ({
            ...prev,
            security: {
              ...prev.security,
              adminName: admin.name,
              adminEmail: admin.email,
            },
          }));
          try {
            await loadAdminCatalog();
          } catch (error) {
            setProducts([]);
            setCategories([]);
            notify(
              error instanceof Error ? error.message : 'Could not load MongoDB catalog.',
              'warning'
            );
          }
          try {
            const response = await fetch('/api/admin/promo-banners', {
              cache: 'no-store',
              credentials: 'same-origin',
            });
            const data = await readApiResponse<{ promoBanners: AdminHomepageConfig['promoBanners'] }>(
              response,
              'Could not load homepage banners from MongoDB.'
            );
            setHomepageConfig((previous) => ({
              ...previous,
              promoBanners: data.promoBanners,
            }));
          } catch (error) {
            notify(
              error instanceof Error ? error.message : 'Could not load homepage banners.',
              'warning'
            );
          }
          try {
            await loadAdminReviews();
          } catch (error) {
            setReviews([]);
            notify(
              error instanceof Error ? error.message : 'Could not load MongoDB reviews.',
              'warning'
            );
          }
          try {
            await loadAdminOrders();
          } catch (error) {
            setOrders([]);
            notify(
              error instanceof Error ? error.message : 'Could not load MongoDB orders.',
              'warning'
            );
          }
          try {
            await loadAdminCustomers();
          } catch (error) {
            setCustomers([]);
            notify(
              error instanceof Error ? error.message : 'Could not load MongoDB customers.',
              'warning'
            );
          }
          try {
            await loadAdminCoupons();
          } catch (error) {
            setCoupons([]);
            notify(
              error instanceof Error ? error.message : 'Could not load MongoDB coupons.',
              'warning'
            );
          }
        }
      } catch {
        setIsAuthenticated(false);
      } finally {
        setAuthReady(true);
      }
    })();
  }, [
    loadAdminCatalog,
    loadAdminCoupons,
    loadAdminCustomers,
    loadAdminOrders,
    loadAdminReviews,
    notify,
  ]);

  // Sync CMS-managed state to shared Storefront snapshot whenever edited
  useEffect(() => {
    if (!cmsHydratedRef.current) return;
    saveCmsSnapshot({
      products,
      categories,
      collections,
      reviews,
      coupons,
      homepageConfig,
      contentPages,
      settings,
      updatedAt: new Date().toISOString(),
    });
  }, [products, categories, collections, reviews, coupons, homepageConfig, contentPages, settings]);

  const login = async (email: string, password: string, rememberMe: boolean) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, rememberMe, adminOnly: true }),
    });
    const data = (await response.json().catch(() => ({}))) as {
      user?: { role?: string; name?: string; email?: string };
      error?: string;
    };
    if (!response.ok || data.user?.role !== 'admin') {
      throw new Error(data.error || 'Invalid email or password.');
    }

    const sessionResponse = await fetch('/api/auth/me?portal=admin', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const sessionData = (await sessionResponse.json().catch(() => ({}))) as {
      user?: { role?: string; name?: string; email?: string } | null;
    };
    if (!sessionResponse.ok || sessionData.user?.role !== 'admin') {
      throw new Error('Login succeeded, but the administrator session cookie could not be verified.');
    }

    setIsAuthenticated(true);
    try {
      await loadAdminCatalog();
    } catch (error) {
      setProducts([]);
      setCategories([]);
      notify(
        error instanceof Error ? error.message : 'Could not load MongoDB catalog.',
        'warning'
      );
    }
    try {
      await loadAdminReviews();
    } catch (error) {
      setReviews([]);
      notify(
        error instanceof Error ? error.message : 'Could not load MongoDB reviews.',
        'warning'
      );
    }
    try {
      await loadAdminOrders();
    } catch (error) {
      setOrders([]);
      notify(
        error instanceof Error ? error.message : 'Could not load MongoDB orders.',
        'warning'
      );
    }
    try {
      await loadAdminCustomers();
    } catch (error) {
      setCustomers([]);
      notify(
        error instanceof Error ? error.message : 'Could not load MongoDB customers.',
        'warning'
      );
    }
    try {
      await loadAdminCoupons();
    } catch (error) {
      setCoupons([]);
      notify(
        error instanceof Error ? error.message : 'Could not load MongoDB coupons.',
        'warning'
      );
    }
    setSettings((prev) => ({
      ...prev,
      security: {
        ...prev.security,
        adminName: sessionData.user?.name || data.user?.name || prev.security.adminName,
        adminEmail: sessionData.user?.email || email,
      },
    }));
    notify('Signed in to starry Admin Portal.');
  };

  const logout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Could not clear the login session.');
      }
      setIsAuthenticated(false);
      setOrders([]);
      setCustomers([]);
      setCoupons([]);
      notify('Signed out of Admin Portal.');
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not clear the login session.',
        'warning'
      );
    }
  };

  const addProduct = async (
    input: Omit<AdminProduct, 'id' | 'createdAt' | 'soldCount'>
  ): Promise<AdminProduct> => {
    const categorySlug =
      categories.find((category) => category.name === input.category)?.slug ??
      slugify(input.category);
    const material = input.material.toLowerCase();
    const productType =
      input.gender === 'Girls'
        ? 'Fashion Jewelry'
        : material.includes('pearl')
          ? 'Pearl'
          : material.includes('kundan')
            ? 'Polki & Kundan'
            : material.includes('zircon') || material.includes('stone')
              ? 'Diamond & Gemstone'
              : '18K Gold';
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: input.name,
        slug: input.slug,
        description: input.description,
        shortDescription: input.description.slice(0, 150),
        category: categorySlug,
        collectionSlug: input.collectionSlug,
        collectionSlugs: input.collectionSlugs,
        gender: input.gender || 'Women',
        productType,
        price: input.price,
        discountPrice: input.salePrice,
        images: input.images,
        sku: input.sku,
        stock: input.stock,
        material: input.material,
        weight: '10.0 g',
        purityOptions: input.colors,
        sizeOptions: input.sizes,
        subcategory: input.subcategory,
        subcategories: input.subcategories,
        jewelleryTypes: input.jewelleryTypes,
        weddingEvents: input.weddingEvents,
        colors: input.colors,
        occasions: input.tags,
        cloudinaryPublicIds: [],
        featured: input.featured,
        isFeatured: input.isFeatured ?? false,
        isBestSeller: input.bestSeller,
        isNewArrival: input.newArrival,
        newArrivalUntil: input.newArrivalUntil,
        isActive: input.status === 'Published',
        showOnHomepage: input.showOnHomepage,
        tag: input.tags[0] || '',
      }),
    });
    const result = await readApiResponse<{ product: StoreProduct }>(
      response,
      'Failed to save product to MongoDB.'
    );
    const created = toAdminProduct(result.product);
    setProducts((prev) => [created, ...prev]);
    notifyStorefrontCatalogChanged();
    notify(`Product "${created.name}" created in MongoDB.`);
    return created;
  };

  const updateProduct = async (id: string, updates: Partial<AdminProduct>): Promise<void> => {
    const categorySlug =
      typeof updates.category === 'string'
        ? categories.find((category) => category.name === updates.category)?.slug ??
          slugify(updates.category)
        : undefined;
    const response = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...(typeof updates.name === 'string' ? { name: updates.name } : {}),
        ...(typeof updates.slug === 'string' ? { slug: updates.slug } : {}),
        ...(typeof updates.description === 'string' ? { description: updates.description } : {}),
        ...(updates.gender === 'Women' ||
        updates.gender === 'Men' ||
        updates.gender === 'Unisex' ||
        updates.gender === 'Girls' ||
        updates.gender === 'Boys'
          ? { gender: updates.gender }
          : {}),
        ...(categorySlug ? { category: categorySlug } : {}),
        ...(typeof updates.collectionSlug === 'string'
          ? { collectionSlug: updates.collectionSlug }
          : {}),
        ...(Array.isArray(updates.collectionSlugs)
          ? { collectionSlugs: updates.collectionSlugs }
          : {}),
        ...(typeof updates.price === 'number' ? { price: updates.price } : {}),
        ...(updates.salePrice !== undefined ? { discountPrice: updates.salePrice } : {}),
        ...(Array.isArray(updates.images) ? { images: updates.images } : {}),
        ...(typeof updates.sku === 'string' ? { sku: updates.sku } : {}),
        ...(typeof updates.stock === 'number' ? { stock: updates.stock } : {}),
        ...(typeof updates.material === 'string' ? { material: updates.material } : {}),
        ...(typeof updates.subcategory === 'string' ? { subcategory: updates.subcategory } : {}),
        ...(Array.isArray(updates.subcategories) ? { subcategories: updates.subcategories } : {}),
        ...(Array.isArray(updates.jewelleryTypes)
          ? { jewelleryTypes: updates.jewelleryTypes }
          : {}),
        ...(Array.isArray(updates.weddingEvents) ? { weddingEvents: updates.weddingEvents } : {}),
        ...(Array.isArray(updates.sizes) ? { sizeOptions: updates.sizes } : {}),
        ...(Array.isArray(updates.colors) ? { colors: updates.colors, purityOptions: updates.colors } : {}),
        ...(Array.isArray(updates.tags)
          ? { occasions: updates.tags, tag: updates.tags[0] ?? '' }
          : {}),
        ...(typeof updates.showOnHomepage === 'boolean'
          ? { showOnHomepage: updates.showOnHomepage }
          : {}),
        ...(typeof updates.featured === 'boolean' ? { featured: updates.featured } : {}),
        ...(typeof updates.isFeatured === 'boolean'
          ? { isFeatured: updates.isFeatured }
          : {}),
        ...(typeof updates.bestSeller === 'boolean' ? { isBestSeller: updates.bestSeller } : {}),
        ...(typeof updates.newArrival === 'boolean' ? { isNewArrival: updates.newArrival } : {}),
        ...(updates.newArrivalUntil !== undefined
          ? { newArrivalUntil: updates.newArrivalUntil }
          : {}),
        ...(typeof updates.status === 'string' ? { isActive: updates.status === 'Published' } : {}),
      }),
    });
    const result = await readApiResponse<{ product: StoreProduct }>(
      response,
      'Could not update MongoDB product.'
    );
    const updated = toAdminProduct(result.product);
    setProducts((prev) => prev.map((product) => (product.id === id ? updated : product)));
    notifyStorefrontCatalogChanged();
    notify(`Product "${updated.name}" updated in MongoDB.`);
  };

  const setProductFeatured = async (id: string, isFeatured: boolean): Promise<void> => {
    const response = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isFeatured }),
    });
    const result = await readApiResponse<{ product: StoreProduct }>(
      response,
      'Could not update featured status.'
    );
    const updated = toAdminProduct(result.product);
    setProducts((prev) => prev.map((product) => (product.id === id ? updated : product)));
    notifyStorefrontCatalogChanged();
    notify(`"${updated.name}" ${isFeatured ? 'added to' : 'removed from'} Featured Products.`);
  };

  const deleteProduct = (id: string) => {
    void (async () => {
      try {
        const response = await fetch(`/api/products/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        await readApiResponse<{ ok: boolean }>(response, 'Could not delete MongoDB product.');
        const target = products.find((product) => product.id === id);
        setProducts((prev) => prev.filter((product) => product.id !== id));
        notifyStorefrontCatalogChanged();
        setCollections((prev) =>
          prev.map((collection) => ({
            ...collection,
            productIds: collection.productIds.filter((productId) => productId !== id),
          }))
        );
        notify(`Deleted "${target?.name ?? 'product'}" from MongoDB.`, 'warning');
      } catch (error) {
        notify(
          error instanceof Error ? error.message : 'Could not delete MongoDB product.',
          'warning'
        );
      }
    })();
  };

  const updateProductStock = (id: string, stock: number) => {
    const clean = Math.max(0, Math.floor(stock));
    void updateProduct(id, { stock: clean }).catch((error: unknown) =>
      notify(
        error instanceof Error ? error.message : 'Could not update MongoDB inventory.',
        'warning'
      )
    );
  };

  const addCategory = async (
    input: Pick<
      AdminCategory,
      'name' | 'slug' | 'audience' | 'parentId' | 'description' | 'image' | 'isActive' |
      'showOnHomepage' | 'showInMenu' | 'menuOrder' | 'seoTitle' | 'seoDescription'
    >
  ): Promise<AdminCategory> => {
    const response = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: input.name,
        slug: input.slug,
        description: input.description,
        audience: input.audience ?? 'Women',
        image: input.image,
        parentId: input.parentId ?? null,
        showOnHomepage: input.showOnHomepage,
        showInMenu: input.showInMenu,
        menuOrder: input.menuOrder,
        isActive: input.isActive,
        seoTitle: input.seoTitle ?? '',
        seoDescription: input.seoDescription ?? '',
      }),
    });
    const result = await readApiResponse<{ category: CategoryInfo }>(
      response,
      'Could not save category to MongoDB.'
    );
    const created = toAdminCategory(
      result.category,
      categories.length + 1,
      categories.map((category) => ({ slug: category.slug, name: category.name }))
    );
    setCategories((previous) =>
      [...previous, created]
        .sort((left, right) => left.sortOrder - right.sortOrder)
    );
    dispatchCategorySync();
    notify(`Category "${created.name}" added to MongoDB.`);
    return created;
  };

  const updateCategory = async (id: string, updates: Partial<AdminCategory>): Promise<void> => {
    const currentCategory = categories.find((category) => category.id === id);
    if (!currentCategory) throw new Error('Category not found. Reload and try again.');
    if (!currentCategory.updatedAt) {
      throw new Error('Category version is unavailable. Reload the category before saving.');
    }
    const response = await fetch(`/api/categories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...(typeof updates.name === 'string' ? { name: updates.name } : {}),
        ...(typeof updates.slug === 'string' ? { slug: updates.slug } : {}),
        ...(updates.audience ? { audience: updates.audience } : {}),
        ...(typeof updates.description === 'string' ? { description: updates.description } : {}),
        ...(typeof updates.image === 'string' ? { image: updates.image } : {}),
        ...(updates.parentId !== undefined ? { parentId: updates.parentId } : {}),
        ...(typeof updates.isActive === 'boolean' ? { isActive: updates.isActive } : {}),
        ...(typeof updates.sortOrder === 'number' ? { sortOrder: updates.sortOrder } : {}),
        ...(typeof updates.showOnHomepage === 'boolean'
          ? { showOnHomepage: updates.showOnHomepage }
          : {}),
        ...(typeof updates.showInMenu === 'boolean' ? { showInMenu: updates.showInMenu } : {}),
        ...(typeof updates.menuOrder === 'number' ? { menuOrder: updates.menuOrder } : {}),
        ...(typeof updates.seoTitle === 'string' ? { seoTitle: updates.seoTitle } : {}),
        ...(typeof updates.seoDescription === 'string'
          ? { seoDescription: updates.seoDescription }
          : {}),
        expectedUpdatedAt: currentCategory.updatedAt,
      }),
    });
    const result = await readApiResponse<{ category: CategoryInfo }>(
      response,
      'Could not update MongoDB category.'
    );
    const updated = toAdminCategory(
      result.category,
      currentCategory.sortOrder,
      categories.map((category) => ({
        slug: category.slug,
        name: category.name,
      }))
    );
    if (typeof updates.sortOrder === 'number') {
      const ordered = [...categories].sort(
        (left, right) => left.sortOrder - right.sortOrder
      );
      const currentIndex = ordered.findIndex((category) => category.id === id);
      if (currentIndex >= 0) {
        const [target] = ordered.splice(currentIndex, 1);
        const targetIndex = Math.max(
          0,
          Math.min(ordered.length, (updated.sortOrder ?? updates.sortOrder) - 1)
        );
        ordered.splice(targetIndex, 0, { ...target, ...updated });
        setCategories(
          ordered.map((category, index) => ({
            ...category,
            sortOrder: index + 1,
          }))
        );
      } else {
        setCategories((previous) =>
          previous.map((category) => (category.id === id ? updated : category))
        );
      }
    } else {
      setCategories((previous) =>
        previous.map((category) => (category.id === id ? updated : category))
      );
    }
    dispatchCategorySync();
    notify(`Category "${updated.name}" updated in MongoDB.`);
  };

  const deleteCategory = (id: string) => {
    void (async () => {
      try {
        const response = await fetch(`/api/categories/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        await readApiResponse<{ ok: boolean }>(response, 'Could not delete MongoDB category.');
        dispatchCategorySync();
        const target = categories.find((category) => category.id === id);
        setCategories((previous) =>
          previous
            .filter((category) => category.id !== id)
            .map((category, index) => ({
              ...category,
              sortOrder: index + 1,
            }))
        );
        if (target) {
          const wasFeatured = isCategoryFeatured(target, homepageConfig.featuredCategoryIds);
          const featuredCategoryIds = removeFeaturedCategory(
            target,
            homepageConfig.featuredCategoryIds
          );
          setHomepageConfig((prev) => ({
            ...prev,
            featuredCategoryIds,
          }));
          if (wasFeatured) {
            try {
              const settings = await saveHomepageCategorySettings({
                showCategories: homepageConfig.showCategories,
                categoriesEyebrow: homepageConfig.categoriesEyebrow,
                categoriesTitle: homepageConfig.categoriesTitle,
                featuredCategoryIds,
              });
              setHomepageConfig((prev) => ({ ...prev, ...settings }));
            } catch (error) {
              notify(
                error instanceof Error
                  ? `Category deleted, but homepage selection could not be synced: ${error.message}`
                  : 'Category deleted, but homepage selection could not be synced.',
                'warning'
              );
            }
          }
        }
        notify(`Category "${target?.name ?? ''}" deleted from MongoDB.`);
      } catch (error) {
        notify(
          error instanceof Error ? error.message : 'Could not delete MongoDB category.',
          'warning'
        );
      }
    })();
  };

  const reorderCategory = async (id: string, direction: 'up' | 'down') => {
    const sorted = [...categories].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
    const index = sorted.findIndex((category) => category.id === id);
    if (index === -1) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;
    const current = sorted[index];
    await updateCategory(current.id, { sortOrder: targetIndex + 1 });
  };

  const addCollection = async (
    input: Omit<AdminCollection, 'id' | 'displayOrder'>
  ): Promise<AdminCollection> => {
    const response = await fetch('/api/collections', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const result = await readApiResponse<{ collection: AdminCollection }>(
      response,
      'Could not save collection to MongoDB.'
    );
    const created = result.collection;
    setCollections((prev) => [...prev, created]);
    notify(`Collection "${created.name}" saved to MongoDB.`);
    return created;
  };

  const updateCollection = async (
    id: string,
    updates: Partial<AdminCollection>
  ): Promise<void> => {
    const response = await fetch(`/api/collections/${encodeURIComponent(id)}`, {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const result = await readApiResponse<{ collection: AdminCollection }>(
      response,
      'Could not update MongoDB collection.'
    );
    setCollections((prev) => prev.map((collection) =>
      collection.id === id ? result.collection : collection
    ));
    notify('Collection saved to MongoDB.');
  };

  const deleteCollection = async (id: string): Promise<void> => {
    const response = await fetch(`/api/collections/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'same-origin',
    });
    await readApiResponse<{ ok: boolean }>(response, 'Could not delete MongoDB collection.');
    const target = collections.find((c) => c.id === id);
    setCollections((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c, idx) => ({ ...c, displayOrder: idx + 1 }))
    );
    notify(`Collection "${target?.name ?? ''}" deleted from MongoDB.`, 'warning');
  };

  const reorderCollection = (id: string, direction: 'up' | 'down') => {
    void (async () => {
      const sorted = [...collections].sort((a, b) => a.displayOrder - b.displayOrder);
      const index = sorted.findIndex((collection) => collection.id === id);
      if (index < 0) return;
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= sorted.length) return;
      const next = [...sorted];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      const ordered = next.map((collection, order) => ({
        ...collection,
        displayOrder: order + 1,
      }));

      try {
        await Promise.all(
          ordered.map(async (collection) => {
            if (collection.displayOrder === sorted.find(
              (current) => current.id === collection.id
            )?.displayOrder) return;
            const response = await fetch(
              `/api/collections/${encodeURIComponent(collection.id)}`,
              {
                method: 'PUT',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ displayOrder: collection.displayOrder }),
              }
            );
            await readApiResponse<{ collection: AdminCollection }>(
              response,
              'Could not save collection order to MongoDB.'
            );
          })
        );
        setCollections(ordered);
        notify('Collection order saved to MongoDB.');
      } catch (error) {
        notify(
          error instanceof Error ? error.message : 'Could not save collection order.',
          'warning'
        );
        await loadAdminCatalog();
      }
    })();
  };

  const updateOrderStatus = (id: string, status: AdminOrderStatus) => {
    void (async () => {
      const apiStatuses: Record<AdminOrderStatus, OrderRecord['status']> = {
        Pending: 'pending',
        Processing: 'processing',
        Shipped: 'shipped',
        Delivered: 'delivered',
        Cancelled: 'cancelled',
      };
      const response = await fetch(`/api/orders/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: apiStatuses[status] }),
      });
      const data = await readApiResponse<{ order: OrderRecord }>(
        response,
        'Could not update order status in MongoDB.'
      );
      setOrders((previous) =>
        previous.map((order) => (order.id === id ? toAdminOrder(data.order) : order))
      );
      notify(`Order ${id} marked as ${status}.`);
    })().catch((error: unknown) => {
      notify(
        error instanceof Error ? error.message : 'Could not update order status.',
        'warning'
      );
    });
  };

  const addCoupon = (input: Omit<AdminCoupon, 'id' | 'usedCount'>) => {
    void (async () => {
      const response = await fetch('/api/coupons', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toCouponApiInput(input)),
      });
      const data = await readApiResponse<{ coupon: AdminCouponApiRecord }>(
        response,
        'Could not create coupon in MongoDB.'
      );
      const created = toAdminCoupon(data.coupon);
      setCoupons((previous) => [created, ...previous]);
      notify(`Coupon ${created.code} created.`);
    })().catch((error: unknown) => {
      notify(
        error instanceof Error ? error.message : 'Could not create coupon.',
        'warning'
      );
    });
  };

  const updateCoupon = (id: string, updates: Partial<AdminCoupon>) => {
    const current = coupons.find((coupon) => coupon.id === id);
    if (!current) {
      notify('Coupon not found. Reload coupons and try again.', 'warning');
      return;
    }
    void (async () => {
      const merged = { ...current, ...updates };
      const response = await fetch(`/api/coupons/${encodeURIComponent(id)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toCouponApiInput(merged)),
      });
      const data = await readApiResponse<{ coupon: AdminCouponApiRecord }>(
        response,
        'Could not update coupon in MongoDB.'
      );
      const updated = toAdminCoupon(data.coupon);
      setCoupons((previous) =>
        previous.map((coupon) => (coupon.id === id ? updated : coupon))
      );
      notify('Coupon updated.');
    })().catch((error: unknown) => {
      notify(
        error instanceof Error ? error.message : 'Could not update coupon.',
        'warning'
      );
    });
  };

  const deleteCoupon = (id: string) => {
    const target = coupons.find((c) => c.id === id);
    if (!target) return;
    void (async () => {
      const response = await fetch(`/api/coupons/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      await readApiResponse<{ ok: boolean }>(
        response,
        'Could not delete coupon from MongoDB.'
      );
      setCoupons((previous) => previous.filter((coupon) => coupon.id !== id));
      notify(`Coupon ${target.code} deleted.`, 'warning');
    })().catch((error: unknown) => {
      notify(
        error instanceof Error ? error.message : 'Could not delete coupon.',
        'warning'
      );
    });
  };

  const updateReviewStatus = async (id: string, status: AdminReviewStatus) => {
    try {
      const response = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isApproved: status === 'Approved',
          isRejected: status === 'Rejected',
        }),
      });
      await readApiResponse<{ ok: boolean }>(response, 'Could not update review moderation.');
      setReviews((prev) => prev.map((review) => (review.id === id ? { ...review, status } : review)));
      notify(`Review marked as ${status}.`);
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not update review moderation.',
        'warning'
      );
    }
  };

  const deleteReview = async (id: string) => {
    try {
      const response = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      await readApiResponse<{ ok: boolean }>(response, 'Could not delete review.');
      setReviews((prev) => prev.filter((review) => review.id !== id));
      notify('Review deleted.', 'warning');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not delete review.', 'warning');
    }
  };

  const updateHomepageConfig = async (updates: Partial<AdminHomepageConfig>): Promise<void> => {
    let persistedUpdates = updates;
    if (updates.promoBanners) {
      const response = await fetch('/api/admin/promo-banners', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promoBanners: updates.promoBanners }),
      });
      const result = await readApiResponse<{
        promoBanners: AdminHomepageConfig['promoBanners'];
      }>(response, 'Could not save homepage banners to MongoDB.');
      persistedUpdates = { ...updates, promoBanners: result.promoBanners };
    }
    const categorySettingKeys: (keyof HomepageCategorySettings)[] = [
      'showCategories',
      'categoriesEyebrow',
      'categoriesTitle',
      'featuredCategoryIds',
    ];
    if (categorySettingKeys.some((key) => Object.prototype.hasOwnProperty.call(updates, key))) {
      const settings: HomepageCategorySettings = {
        showCategories: updates.showCategories ?? homepageConfig.showCategories,
        categoriesEyebrow: updates.categoriesEyebrow ?? homepageConfig.categoriesEyebrow,
        categoriesTitle: updates.categoriesTitle ?? homepageConfig.categoriesTitle,
        featuredCategoryIds: updates.featuredCategoryIds ?? homepageConfig.featuredCategoryIds,
      };
      const savedSettings = await saveHomepageCategorySettings(settings);
      persistedUpdates = { ...persistedUpdates, ...savedSettings };
    }
    setHomepageConfig((prev) => ({ ...prev, ...persistedUpdates }));
    notify('Homepage & storefront layout saved.');
  };

  const updateContentPage = (id: string, updates: Partial<AdminContentPage>) => {
    setContentPages((prev) =>
      prev.map((pg) =>
        pg.id === id
          ? {
              ...pg,
              ...updates,
              updatedAt: new Date().toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              }),
            }
          : pg
      )
    );
    notify('Content page published.');
  };

  const updateSettings = <K extends keyof AdminSettings>(
    section: K,
    values: AdminSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [section]: values }));
    notify('Settings saved and synced.');
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    notify('All notifications marked as read.');
  };

  const resetStorefrontDefaults = () => {
    const defaults = resetCmsSnapshot();
    setProducts(defaults.products);
    setCategories(defaults.categories);
    setCollections(defaults.collections);
    setReviews([]);
    setCoupons(defaults.coupons);
    setHomepageConfig(defaults.homepageConfig);
    setContentPages(defaults.contentPages);
    setSettings(defaults.settings);
    notify('Storefront data reset to default catalog.');
    void saveHomepageCategorySettings({
      showCategories: defaults.homepageConfig.showCategories,
      categoriesEyebrow: defaults.homepageConfig.categoriesEyebrow,
      categoriesTitle: defaults.homepageConfig.categoriesTitle,
      featuredCategoryIds: defaults.homepageConfig.featuredCategoryIds,
    })
      .then((savedSettings) => {
        setHomepageConfig((previous) => ({ ...previous, ...savedSettings }));
      })
      .catch((error: unknown) => {
        notify(
          error instanceof Error
            ? `Defaults reset locally, but homepage categories could not be synced: ${error.message}`
            : 'Defaults reset locally, but homepage categories could not be synced.',
          'warning'
        );
      });
  };

  const openConfirm = (dialog: ConfirmDialogState) => setConfirmDialog(dialog);
  const closeConfirm = () => setConfirmDialog(null);

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        authReady,
        login,
        logout,
        products,
        addProduct,
        updateProduct,
        setProductFeatured,
        deleteProduct,
        updateProductStock,
        categories,
        categoriesLoading,
        categoriesError,
        refreshCategories,
        addCategory,
        updateCategory,
        deleteCategory,
        reorderCategory,
        collections,
        addCollection,
        updateCollection,
        deleteCollection,
        reorderCollection,
        orders,
        updateOrderStatus,
        customers,
        coupons,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        reviews,
        updateReviewStatus,
        deleteReview,
        homepageConfig,
        updateHomepageConfig,
        contentPages,
        updateContentPage,
        settings,
        updateSettings,
        notifications,
        markAllNotificationsRead,
        resetStorefrontDefaults,
        toasts,
        notify,
        confirmDialog,
        openConfirm,
        closeConfirm,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return ctx;
}

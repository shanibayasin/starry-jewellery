'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { slugify } from '@/lib/validators';
import {
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_COLLECTIONS,
  INITIAL_ADMIN_COUPONS,
  INITIAL_ADMIN_CUSTOMERS,
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ADMIN_ORDERS,
  INITIAL_ADMIN_PRODUCTS,
  INITIAL_ADMIN_REVIEWS,
  INITIAL_ADMIN_SETTINGS,
  INITIAL_CONTENT_PAGES,
  INITIAL_HOMEPAGE_CONFIG,
} from '@/data/adminMockData';
import {
  loadCmsSnapshot,
  resetCmsSnapshot,
  saveCmsSnapshot,
} from '@/lib/storefrontSync';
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
} from '@/types/admin';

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

interface AdminContextValue {
  isAuthenticated: boolean;
  authReady: boolean;
  login: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  logout: () => Promise<void>;

  products: AdminProduct[];
  addProduct: (product: Omit<AdminProduct, 'id' | 'createdAt' | 'soldCount'>) => AdminProduct;
  updateProduct: (id: string, updates: Partial<AdminProduct>) => void;
  deleteProduct: (id: string) => void;
  updateProductStock: (id: string, stock: number) => void;

  categories: AdminCategory[];
  addCategory: (category: Omit<AdminCategory, 'id' | 'productCount' | 'displayOrder'>) => void;
  updateCategory: (id: string, updates: Partial<AdminCategory>) => void;
  deleteCategory: (id: string) => void;
  reorderCategory: (id: string, direction: 'up' | 'down') => void;

  collections: AdminCollection[];
  addCollection: (collection: Omit<AdminCollection, 'id' | 'displayOrder'>) => void;
  updateCollection: (id: string, updates: Partial<AdminCollection>) => void;
  deleteCollection: (id: string) => void;
  reorderCollection: (id: string, direction: 'up' | 'down') => void;

  orders: AdminOrder[];
  updateOrderStatus: (id: string, status: AdminOrderStatus) => void;

  customers: AdminCustomer[];

  coupons: AdminCoupon[];
  addCoupon: (coupon: Omit<AdminCoupon, 'id' | 'usedCount'>) => void;
  updateCoupon: (id: string, updates: Partial<AdminCoupon>) => void;
  deleteCoupon: (id: string) => void;

  reviews: AdminReview[];
  updateReviewStatus: (id: string, status: AdminReviewStatus) => void;
  deleteReview: (id: string) => void;

  homepageConfig: AdminHomepageConfig;
  updateHomepageConfig: (updates: Partial<AdminHomepageConfig>) => void;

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
  const [categories, setCategories] = useState<AdminCategory[]>(INITIAL_ADMIN_CATEGORIES);
  const [collections, setCollections] = useState<AdminCollection[]>(INITIAL_ADMIN_COLLECTIONS);
  const [orders, setOrders] = useState<AdminOrder[]>(INITIAL_ADMIN_ORDERS);
  const [customers] = useState<AdminCustomer[]>(INITIAL_ADMIN_CUSTOMERS);
  const [coupons, setCoupons] = useState<AdminCoupon[]>(INITIAL_ADMIN_COUPONS);
  const [reviews, setReviews] = useState<AdminReview[]>(INITIAL_ADMIN_REVIEWS);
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

  useEffect(() => {
    try {
      const snap = loadCmsSnapshot();
      setProducts(snap.products);
      setCategories([...snap.categories].sort((a, b) => a.displayOrder - b.displayOrder));
      setCollections([...snap.collections].sort((a, b) => a.displayOrder - b.displayOrder));
      setReviews(snap.reviews);
      setCoupons(snap.coupons);
      setHomepageConfig(snap.homepageConfig);
      setContentPages(snap.contentPages);
      setSettings(snap.settings);
    } catch {
      // Ignore storage failures
    }
    cmsHydratedRef.current = true;

    void fetch('/api/auth/me', { cache: 'no-store', credentials: 'same-origin' })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Unable to verify administrator session.');
        }
        const data = (await response.json()) as {
          user?: { email: string; name: string; role: string } | null;
        };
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
        }
      })
      .catch(() => setIsAuthenticated(false))
      .finally(() => setAuthReady(true));
  }, []);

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

  const notify = useCallback((text: string, tone: 'success' | 'warning' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    }
  }, []);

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

    const sessionResponse = await fetch('/api/auth/me', {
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
    setSettings((prev) => ({
      ...prev,
      security: {
        ...prev.security,
        adminName: sessionData.user?.name || data.user?.name || prev.security.adminName,
        adminEmail: sessionData.user?.email || email,
      },
    }));
    notify('Signed in to Zarza Admin Portal.');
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
      notify('Signed out of Admin Portal.');
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not clear the login session.',
        'warning'
      );
    }
  };

  const addProduct = (input: Omit<AdminProduct, 'id' | 'createdAt' | 'soldCount'>) => {
    void fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: input.name,
        slug: input.slug,
        description: input.description,
        shortDescription: input.description.slice(0, 150),
        category: input.category,
        gender: 'Women',
        productType: '18K Gold',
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
        colors: input.colors,
        occasions: input.tags,
        cloudinaryPublicIds: [],
        featured: input.featured,
        isBestSeller: input.bestSeller,
        isNewArrival: input.newArrival,
        isActive: input.status === 'Published',
        tag: input.tags[0] || '',
      }),
    }).then(async (response) => {
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to save product to MongoDB.');
      }
    }).catch((error) => notify(error instanceof Error ? error.message : 'Failed to save product.', 'warning'));
    const created: AdminProduct = {
      ...input,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      soldCount: 0,
    };
    setProducts((prev) => [created, ...prev]);
    notify(`Product "${created.name}" created and synced to storefront.`);
    return created;
  };

  const updateProduct = (id: string, updates: Partial<AdminProduct>) => {
    void fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...(typeof updates.name === 'string' ? { name: updates.name } : {}),
        ...(typeof updates.slug === 'string' ? { slug: updates.slug } : {}),
        ...(typeof updates.description === 'string' ? { description: updates.description } : {}),
        ...(typeof updates.category === 'string' ? { category: updates.category } : {}),
        ...(typeof updates.price === 'number' ? { price: updates.price } : {}),
        ...(updates.salePrice !== undefined ? { discountPrice: updates.salePrice } : {}),
        ...(Array.isArray(updates.images) ? { images: updates.images } : {}),
        ...(typeof updates.sku === 'string' ? { sku: updates.sku } : {}),
        ...(typeof updates.stock === 'number' ? { stock: updates.stock } : {}),
        ...(typeof updates.material === 'string' ? { material: updates.material } : {}),
        ...(typeof updates.featured === 'boolean' ? { featured: updates.featured } : {}),
        ...(typeof updates.bestSeller === 'boolean' ? { isBestSeller: updates.bestSeller } : {}),
        ...(typeof updates.newArrival === 'boolean' ? { isNewArrival: updates.newArrival } : {}),
        ...(typeof updates.status === 'string' ? { isActive: updates.status === 'Published' } : {}),
      }),
    }).catch(() => notify('Could not update MongoDB product.', 'warning'));
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    notify('Product details saved and published.');
  };

  const deleteProduct = (id: string) => {
    void fetch(`/api/products/${encodeURIComponent(id)}`, { method: 'DELETE' })
      .catch(() => notify('Could not delete MongoDB product.', 'warning'));
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCollections((prev) =>
      prev.map((col) => ({
        ...col,
        productIds: col.productIds.filter((pid) => pid !== id),
      }))
    );
    notify(`Deleted "${target?.name ?? 'product'}".`, 'warning');
  };

  const updateProductStock = (id: string, stock: number) => {
    const clean = Math.max(0, Math.floor(stock));
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: clean } : p)));
    notify(`Inventory updated to ${clean} units.`);
  };

  const addCategory = (
    input: Omit<AdminCategory, 'id' | 'productCount' | 'displayOrder'>
  ) => {
    void fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: input.name,
        slug: input.slug,
        tagline: input.description,
        audience: 'Women',
        image: input.image,
        parentCategorySlug: input.parentCategory ? slugify(input.parentCategory) : null,
        subcategories: input.subcategories,
        isActive: input.isActive,
      }),
    }).catch(() => notify('Could not save category to MongoDB.', 'warning'));
    const created: AdminCategory = {
      ...input,
      id: `cat-${Date.now()}`,
      productCount: 0,
      displayOrder: categories.length + 1,
    };
    setCategories((prev) => [...prev, created]);
    notify(`Category "${created.name}" added.`);
  };

  const updateCategory = (id: string, updates: Partial<AdminCategory>) => {
    void fetch(`/api/categories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...(typeof updates.name === 'string' ? { name: updates.name } : {}),
        ...(typeof updates.slug === 'string' ? { slug: updates.slug } : {}),
        ...(typeof updates.description === 'string' ? { tagline: updates.description } : {}),
        ...(typeof updates.image === 'string' ? { image: updates.image } : {}),
        ...(typeof updates.isActive === 'boolean' ? { isActive: updates.isActive } : {}),
        ...(Array.isArray(updates.subcategories) ? { subcategories: updates.subcategories } : {}),
      }),
    }).catch(() => notify('Could not update MongoDB category.', 'warning'));
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    notify('Category updated on storefront.');
  };

  const deleteCategory = (id: string) => {
    void fetch(`/api/categories/${encodeURIComponent(id)}`, { method: 'DELETE' })
      .catch(() => notify('Could not delete MongoDB category.', 'warning'));
    const target = categories.find((c) => c.id === id);
    setCategories((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c, idx) => ({ ...c, displayOrder: idx + 1 }))
    );
    notify(`Category "${target?.name ?? ''}" deleted.`, 'warning');
  };

  const reorderCategory = (id: string, direction: 'up' | 'down') => {
    setCategories((prev) => {
      const sorted = [...prev].sort((a, b) => a.displayOrder - b.displayOrder);
      const idx = sorted.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= sorted.length) return prev;
      const next = [...sorted];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return next.map((c, i) => ({ ...c, displayOrder: i + 1 }));
    });
    notify('Category display order updated.');
  };

  const addCollection = (input: Omit<AdminCollection, 'id' | 'displayOrder'>) => {
    void fetch('/api/collections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    }).catch(() => notify('Could not save collection to MongoDB.', 'warning'));
    const created: AdminCollection = {
      ...input,
      id: `col-${Date.now()}`,
      displayOrder: collections.length + 1,
    };
    setCollections((prev) => [...prev, created]);
    notify(`Collection "${created.name}" created.`);
  };

  const updateCollection = (id: string, updates: Partial<AdminCollection>) => {
    void fetch(`/api/collections/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    }).catch(() => notify('Could not update MongoDB collection.', 'warning'));
    setCollections((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    notify('Collection saved and synced.');
  };

  const deleteCollection = (id: string) => {
    void fetch(`/api/collections/${encodeURIComponent(id)}`, { method: 'DELETE' })
      .catch(() => notify('Could not delete MongoDB collection.', 'warning'));
    const target = collections.find((c) => c.id === id);
    setCollections((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c, idx) => ({ ...c, displayOrder: idx + 1 }))
    );
    notify(`Collection "${target?.name ?? ''}" deleted.`, 'warning');
  };

  const reorderCollection = (id: string, direction: 'up' | 'down') => {
    setCollections((prev) => {
      const sorted = [...prev].sort((a, b) => a.displayOrder - b.displayOrder);
      const idx = sorted.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= sorted.length) return prev;
      const next = [...sorted];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return next.map((c, i) => ({ ...c, displayOrder: i + 1 }));
    });
    notify('Collection order updated.');
  };

  const updateOrderStatus = (id: string, status: AdminOrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              status,
              paymentStatus:
                status === 'Delivered'
                  ? 'Paid'
                  : status === 'Cancelled' && o.paymentMethod !== 'COD'
                  ? 'Refunded'
                  : o.paymentStatus,
            }
          : o
      )
    );
    notify(`Order ${id} marked as ${status}.`);
  };

  const addCoupon = (input: Omit<AdminCoupon, 'id' | 'usedCount'>) => {
    const created: AdminCoupon = {
      ...input,
      id: `cpn-${Date.now()}`,
      usedCount: 0,
    };
    setCoupons((prev) => [created, ...prev]);
    notify(`Coupon ${created.code} created.`);
  };

  const updateCoupon = (id: string, updates: Partial<AdminCoupon>) => {
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    notify('Coupon updated.');
  };

  const deleteCoupon = (id: string) => {
    const target = coupons.find((c) => c.id === id);
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    notify(`Coupon ${target?.code ?? ''} deleted.`, 'warning');
  };

  const updateReviewStatus = (id: string, status: AdminReviewStatus) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    notify(`Review marked as ${status} on storefront.`);
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    notify('Review deleted.', 'warning');
  };

  const updateHomepageConfig = (updates: Partial<AdminHomepageConfig>) => {
    setHomepageConfig((prev) => ({ ...prev, ...updates }));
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
    setReviews(defaults.reviews);
    setCoupons(defaults.coupons);
    setHomepageConfig(defaults.homepageConfig);
    setContentPages(defaults.contentPages);
    setSettings(defaults.settings);
    notify('Storefront data reset to default catalog.');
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
        deleteProduct,
        updateProductStock,
        categories,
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

'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isWomensJewelryProduct } from '@/lib/catalogRules';
import type { AuthUser, CartItem, OrderSummary, Product } from '@/types/store';

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  cartSubtotal: number;
  isCartDrawerOpen: boolean;
  quickViewProduct: Product | null;
  lastOrder: OrderSummary | null;
  toasts: ToastMessage[];
  user: AuthUser | null;
  authLoading: boolean;
  adminExists: boolean;
  addToCart: (
    product: Product,
    options?: { purity?: string; size?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  updateCartQuantity: (productId: string, purity: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, purity: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  setCartDrawerOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setLastOrder: (order: OrderSummary) => void;
  notify: (text: string) => void;
  refreshAuth: () => Promise<void>;
  setAuthUser: (user: AuthUser | null) => void;
  logout: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = 'luxeora_cart_v1';
const WISHLIST_KEY = 'luxeora_wishlist_v1';
const ORDER_KEY = 'luxeora_last_order_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [lastOrder, setLastOrderState] = useState<OrderSummary | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminExists, setAdminExists] = useState(true);

  const notify = useCallback((text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    }
  }, []);

  const refreshAuth = useCallback(async () => {
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as {
          user: AuthUser | null;
          adminExists?: boolean;
        };
        setUser(data.user ?? null);
        setAdminExists(Boolean(data.adminExists));

        if (data.user) {
          const wRes = await fetch('/api/wishlist', { cache: 'no-store' });
          if (wRes.ok) {
            const wData = (await wRes.json()) as { productIds?: string[] };
            if (Array.isArray(wData.productIds)) {
              setWishlist(wData.productIds);
            }
          }
        }
      }
    } catch {
      // Keep current state if network fails
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_KEY);
      if (savedCart) {
        const savedItems = JSON.parse(savedCart) as CartItem[];
        setCart(
          savedItems.filter(
            (item) =>
              item?.product?.isActive !== false &&
              isWomensJewelryProduct(item?.product?.gender, item?.product?.category)
          )
        );
      }

      const savedWishlist = window.localStorage.getItem(WISHLIST_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist) as string[]);

      const savedOrder = window.localStorage.getItem(ORDER_KEY);
      if (savedOrder) setLastOrderState(JSON.parse(savedOrder) as OrderSummary);
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
    void refreshAuth();
  }, [refreshAuth]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist, hydrated]);

  const addToCart: StoreContextValue['addToCart'] = (product, options) => {
    const selectedPurity = options?.purity ?? product.purityOptions[0] ?? '22K Yellow Gold';
    const selectedSize = options?.size ?? product.sizeOptions[0] ?? 'Standard';
    const qty = options?.quantity ?? 1;
    const openDrawer = options?.openDrawer ?? true;

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          (item.product.id === product.id || item.product.slug === product.slug) &&
          item.selectedPurity === selectedPurity &&
          item.selectedSize === selectedSize
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { product, quantity: qty, selectedPurity, selectedSize }];
    });

    notify(`Added ${product.name} to your shopping bag.`);
    if (openDrawer) {
      setCartDrawerOpen(true);
    }
  };

  const updateCartQuantity = (productId: string, purity: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.product.id === productId &&
            item.selectedPurity === purity &&
            item.selectedSize === size
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, purity: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedPurity === purity &&
            item.selectedSize === size
          )
      )
    );
    notify('Item removed from your shopping bag.');
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string, productName?: string) => {
    const exists = wishlist.includes(productId);
    const next = exists ? wishlist.filter((id) => id !== productId) : [...wishlist, productId];
    setWishlist(next);

    notify(
      exists
        ? `${productName ?? 'Piece'} removed from your wishlist.`
        : `${productName ?? 'Piece'} saved to your wishlist.`
    );

    if (user) {
      void fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      }).catch(() => {
        // Ignore silent background sync failures
      });
    }
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const setLastOrder = (order: OrderSummary) => {
    setLastOrderState(order);
    try {
      window.localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  };

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    notify('You have signed out of your STARRY account.');
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.pricePkr * item.quantity, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartSubtotal,
        isCartDrawerOpen,
        quickViewProduct,
        lastOrder,
        toasts,
        user,
        authLoading,
        adminExists,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        setCartDrawerOpen,
        setQuickViewProduct,
        setLastOrder,
        notify,
        refreshAuth,
        setAuthUser: setUser,
        logout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}

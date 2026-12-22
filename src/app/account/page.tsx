'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Eye,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { IMAGES, PAKISTAN_CITIES, formatPkr } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { OrderRecord, Product } from '@/types/store';

type AccountTab = 'profile' | 'orders' | 'wishlist' | 'addresses';

interface CustomerOrderRecord {
  id: string;
  date: string;
  totalPkr: number;
  status: 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: string;
  address: string;
  items: { name: string; image: string; qty: number; pricePkr: number; variant: string }[];
}

interface CustomerAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  street: string;
  city: string;
  isDefault: boolean;
}

interface ProductCatalogPage {
  products: Product[];
  totalPages: number;
  source: 'mongodb' | 'static';
}

async function loadBridalProducts(signal: AbortSignal): Promise<Product[]> {
  const loadPage = async (page: number): Promise<ProductCatalogPage> => {
    const response = await fetch(
      `/api/products?scope=bridal&limit=100&page=${page}`,
      { signal }
    );
    if (!response.ok) {
      throw new Error(`Bridal product request failed with HTTP ${response.status}.`);
    }

    const result = (await response.json()) as ProductCatalogPage;
    if (result.source !== 'mongodb') {
      throw new Error('The live Bridal product catalog is not connected to MongoDB.');
    }
    return result;
  };

  const firstPage = await loadPage(1);
  const remainingPages = await Promise.all(
    Array.from({ length: Math.max(0, firstPage.totalPages - 1) }, (_, index) =>
      loadPage(index + 2)
    )
  );
  return [firstPage, ...remainingPages].flatMap((page) => page.products);
}

export default function AccountPage() {
  const { user, logout, wishlist, toggleWishlist, addToCart, lastOrder, notify } = useStore();
  const { publishedProducts, catalogLoading, catalogError } = useStorefrontCms();
  const [bridalProducts, setBridalProducts] = useState<Product[]>([]);
  const [bridalProductsLoading, setBridalProductsLoading] = useState(true);
  const [bridalProductsError, setBridalProductsError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AccountTab>('orders');
  const [loggedOutLocal, setLoggedOutLocal] = useState(false);

  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileCity, setProfileCity] = useState(user?.city || '');

  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState('');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('Lahore');
  const [newAddrPhone, setNewAddrPhone] = useState('');

  const [selectedOrder, setSelectedOrder] = useState<CustomerOrderRecord | null>(null);
  const [accountOrders, setAccountOrders] = useState<OrderRecord[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  useEffect(() => {
    setProfileName(user?.name || '');
    setProfileEmail(user?.email || '');
    setProfilePhone(user?.phone || '');
    setProfileCity(user?.city || '');
  }, [user]);

  useEffect(() => {
    if (!user?.email) {
      setAccountOrders([]);
      setOrdersLoading(false);
      setOrdersError(null);
      return;
    }

    const controller = new AbortController();
    setOrdersLoading(true);
    setOrdersError(null);
    void fetch('/api/orders', {
      cache: 'no-store',
      credentials: 'same-origin',
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = (await response.json()) as {
          orders?: OrderRecord[];
          error?: string;
        };
        if (!response.ok) {
          throw new Error(data.error || 'Could not load your order history.');
        }
        setAccountOrders(data.orders ?? []);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setOrdersError(
          error instanceof Error ? error.message : 'Could not load your order history.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setOrdersLoading(false);
      });

    return () => controller.abort();
  }, [user?.email]);

  useEffect(() => {
    const controller = new AbortController();
    void loadBridalProducts(controller.signal)
      .then(setBridalProducts)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error('Failed to load Bridal products for the account wishlist.', error);
        setBridalProductsError(
          error instanceof Error ? error.message : 'Could not load Bridal products.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setBridalProductsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const combinedOrders = useMemo(() => {
    const statusLabels: Record<OrderRecord['status'], CustomerOrderRecord['status']> = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      processing: 'Processing',
      shipped: 'Shipped',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    };
    const actualOrders: CustomerOrderRecord[] = accountOrders.map((order) => ({
      id: order.orderNumber,
      date: order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-PK') : '',
      totalPkr: order.total,
      status: statusLabels[order.status],
      paymentMethod: order.paymentMethod,
      address: [order.address, order.city].filter(Boolean).join(', '),
      items: order.items.map((item) => ({
        name: item.name,
        image: item.image,
        qty: item.quantity,
        pricePkr: item.price,
        variant: [item.selectedPurity, item.selectedSize].filter(Boolean).join(' • '),
      })),
    }));
    if (!lastOrder || actualOrders.some((order) => order.id === lastOrder.orderNumber)) {
      return actualOrders;
    }
    const recent: CustomerOrderRecord = {
      id: lastOrder.orderNumber,
      date: lastOrder.createdAt,
      totalPkr: lastOrder.totalPkr,
      status: 'Processing',
      paymentMethod: lastOrder.paymentMethod,
      address: [lastOrder.address, lastOrder.city].filter(Boolean).join(', '),
      items: lastOrder.items.map((item) => ({
        name: item.product.name,
        image: item.product.image,
        qty: item.quantity,
        pricePkr: item.product.pricePkr,
        variant: [item.selectedPurity, item.selectedSize].filter(Boolean).join(' • '),
      })),
    };
    return [recent, ...actualOrders];
  }, [accountOrders, lastOrder]);

  const savedWishlistProducts = useMemo(
    () => {
      const productsById = new Map(
        [...publishedProducts, ...bridalProducts].map((product) => [product.id, product])
      );
      return [...productsById.values()].filter(
        (product) => wishlist.includes(product.id) || wishlist.includes(product.slug)
      );
    },
    [bridalProducts, publishedProducts, wishlist]
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    notify('Profile details updated.');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrLabel.trim() || !newAddrStreet.trim()) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        label: newAddrLabel.trim(),
        recipient: profileName,
        phone: newAddrPhone.trim() || profilePhone,
        street: newAddrStreet.trim(),
        city: newAddrCity,
        isDefault: prev.length === 0,
      },
    ]);
    setNewAddrLabel('');
    setNewAddrStreet('');
    setNewAddrPhone('');
    setShowAddAddress(false);
    notify('Shipping address added.');
  };

  const handleLogout = async () => {
    await logout();
    setLoggedOutLocal(true);
  };

  if (loggedOutLocal) {
    return (
      <div className="bg-[#FFF8F1] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-8 text-center space-y-4 shadow-[0_14px_34px_-18px_rgba(59,33,23,0.18)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1DFD0] text-[#5A2E1B]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#3B2117]">
            Signed Out Safely
          </h1>
          <p className="text-sm text-[#7A5B4C]">
            You have signed out of your customer account. Sign back in anytime to view orders and saved pieces.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setLoggedOutLocal(false)}
              className="flex-1 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#3B2117] transition cursor-pointer"
            >
              Continue as {profileName.split(' ')[0]}
            </button>
            <Link
              href="/sign-in"
              className="flex-1 rounded-xl border border-[#DECBB8] bg-white px-4 py-2.5 text-xs font-semibold text-[#3B2117] hover:bg-[#F1DFD0] transition"
            >
              Sign In Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFF8F1] min-h-screen py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-[#8C6D5E] flex items-center gap-1.5 mb-1">
              <Link href="/" className="hover:text-[#5A2E1B]">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#3B2117] font-medium">My Account</span>
            </nav>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2117]">
              My Account
            </h1>
          </div>

          <Link
            href="/shop"
            className="text-xs font-semibold text-[#5A2E1B] hover:underline"
          >
            Continue Shopping →
          </Link>
        </div>

        {/* Main Two-Column Account Card matching Reference Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] shadow-[0_14px_34px_-18px_rgba(59,33,23,0.16)] overflow-hidden">
          {/* Left Customer Profile Sidebar */}
          <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#EFE2D3] bg-[#FAF4ED]/65 p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-col items-center text-center pb-6 border-b border-[#EAD8C6]">
                <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-[#D8B878] bg-[#F1DFD0] shadow-xs">
                  <LuxuryImage
                    src={IMAGES.starryHeroBridal}
                    alt={profileName}
                    objectPosition="center top"
                  />
                </div>
                <h2 className="mt-3 font-serif text-xl font-semibold text-[#3B2117]">
                  {profileName}
                </h2>
                <p className="text-xs text-[#7A5B4C]">{profileEmail}</p>
              </div>

              <nav aria-label="Account sections" className="mt-4 space-y-1">
                {[
                  { id: 'profile' as const, label: 'My Profile', icon: User },
                  { id: 'orders' as const, label: 'My Orders', icon: Package },
                  { id: 'wishlist' as const, label: `Wishlist (${savedWishlistProducts.length})`, icon: Heart },
                  { id: 'addresses' as const, label: 'Addresses', icon: MapPin },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-[#F1DFD0] text-[#3B2117]'
                          : 'text-[#5A3E31] hover:bg-[#F1DFD0]/55'
                      }`}
                    >
                      <Icon className="h-4 w-4 text-[#7A5B4C]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-6 flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#7A5B4C] hover:bg-[#FDE9E7] hover:text-[#A83227] transition cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </aside>

          {/* Right Panel Content */}
          <div className="md:col-span-8 p-6 sm:p-8">
            {/* Tab: Order History (Default matching reference) */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                  Order History
                </h2>
                {ordersLoading && (
                  <p className="text-sm text-[#7A5B4C]" role="status">
                    Loading your orders…
                  </p>
                )}
                {ordersError && (
                  <p className="text-sm text-[#A83227]" role="alert">
                    {ordersError}
                  </p>
                )}
                {!ordersLoading && !ordersError && combinedOrders.length === 0 && (
                  <p className="text-sm text-[#7A5B4C]">
                    {user
                      ? 'No orders are associated with your account yet.'
                      : 'Sign in to view your order history.'}
                  </p>
                )}

                <div className="space-y-3.5">
                  {combinedOrders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-xl border border-[#EAD8C6] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#D8B878] transition"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <p className="text-sm font-bold text-[#3B2117] tabular-nums">
                            Order {order.id}
                          </p>
                          <span className="text-[11px] text-[#8C6D5E] tabular-nums">
                            {order.date}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-[#3B2117] tabular-nums">
                          {formatPkr(order.totalPkr)}
                        </p>
                        <div>
                          <span
                            className={`inline-flex rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${
                              order.status === 'Delivered'
                                ? 'bg-[#E6F4EA] text-[#226A3E]'
                                : 'bg-[#FEF3D6] text-[#9E620A]'
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A2E1B] hover:text-[#3B2117] hover:underline cursor-pointer self-start sm:self-center"
                      >
                        <span>View Details →</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: My Profile */}
            {activeTab === 'profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
                <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                  My Profile
                </h2>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full rounded-xl border border-[#DFCBB8] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#DFCBB8] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="w-full rounded-xl border border-[#DFCBB8] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] tabular-nums focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                        City
                      </label>
                      <select
                        value={profileCity}
                        onChange={(e) => setProfileCity(e.target.value)}
                        className="w-full rounded-xl border border-[#DFCBB8] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                      >
                        {PAKISTAN_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#3B2117] transition cursor-pointer"
                >
                  Save Profile
                </button>
              </form>
            )}

            {/* Tab: Wishlist */}
            {activeTab === 'wishlist' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                    Saved Wishlist
                  </h2>
                  <Link
                    href="/wishlist"
                    className="text-xs font-semibold text-[#5A2E1B] hover:underline"
                  >
                    Open Full Wishlist →
                  </Link>
                </div>

                {catalogLoading || bridalProductsLoading ? (
                  <p role="status" className="rounded-xl border border-[#EAD8C6] bg-[#FAF7F3] p-8 text-center text-sm text-[#7A5B4C]">
                    Loading your saved pieces...
                  </p>
                ) : catalogError || bridalProductsError ? (
                  <p role="alert" className="rounded-xl border border-[#B94A3E]/35 bg-[#B94A3E]/10 p-4 text-sm text-[#8C2E24]">
                    Your wishlist could not be loaded: {catalogError || bridalProductsError}
                  </p>
                ) : savedWishlistProducts.length === 0 ? (
                  <div className="rounded-xl border border-[#EAD8C6] bg-[#FAF7F3] p-8 text-center space-y-3">
                    <p className="text-sm text-[#7A5B4C]">
                      No saved pieces in your wishlist yet.
                    </p>
                    <Link
                      href="/shop"
                      className="inline-block rounded-xl bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-[#FFF8F1]"
                    >
                      Explore Jewellery
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {savedWishlistProducts.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-3 rounded-xl border border-[#EAD8C6] bg-white p-3"
                      >
                        <Link
                          href={`/product/${p.slug}`}
                          className="h-16 w-16 shrink-0 rounded-lg overflow-hidden bg-[#F7EBDD]"
                        >
                          <LuxuryImage src={p.image} alt={p.name} />
                        </Link>
                        <div className="min-w-0 flex-1 space-y-1">
                          <Link
                            href={`/product/${p.slug}`}
                            className="block truncate text-xs font-semibold text-[#3B2117]"
                          >
                            {p.name}
                          </Link>
                          <p className="text-xs font-bold text-[#5A2E1B] tabular-nums">
                            {formatPkr(p.pricePkr)}
                          </p>
                          <div className="flex items-center gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={() => addToCart(p)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#5A2E1B] px-2.5 py-1 text-[10px] font-semibold text-[#FFF8F1] cursor-pointer"
                            >
                              <ShoppingBag className="h-3 w-3" />
                              Add
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(p.id, p.name)}
                              className="text-[11px] font-medium text-[#8C6D5E] hover:text-[#B94A3E] cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab: Addresses */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                    Saved Addresses
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowAddAddress((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#5A2E1B] px-3.5 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#3B2117] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Address
                  </button>
                </div>

                {showAddAddress && (
                  <form
                    onSubmit={handleAddAddress}
                    className="rounded-xl border border-[#D8B878] bg-[#FAF4ED] p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={newAddrLabel}
                        onChange={(e) => setNewAddrLabel(e.target.value)}
                        placeholder="Label (e.g. Parents Home)"
                        className="rounded-xl border border-[#DFCBB8] bg-white px-3 py-2 text-xs"
                      />
                      <select
                        value={newAddrCity}
                        onChange={(e) => setNewAddrCity(e.target.value)}
                        className="rounded-xl border border-[#DFCBB8] bg-white px-3 py-2 text-xs"
                      >
                        {PAKISTAN_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      required
                      value={newAddrStreet}
                      onChange={(e) => setNewAddrStreet(e.target.value)}
                      placeholder="Full street address, sector/block"
                      className="w-full rounded-xl border border-[#DFCBB8] bg-white px-3 py-2 text-xs"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={newAddrPhone}
                        onChange={(e) => setNewAddrPhone(e.target.value)}
                        placeholder="Delivery phone (+92...)"
                        className="flex-1 rounded-xl border border-[#DFCBB8] bg-white px-3 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-[#FFF8F1]"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="rounded-xl border border-[#EAD8C6] bg-white p-4 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#3B2117]">{addr.label}</span>
                          {addr.isDefault && (
                            <span className="rounded-md bg-[#F1DFD0] px-2 py-0.5 text-[10px] font-semibold text-[#5A2E1B]">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-[#5A3E31]">
                          {addr.street}, {addr.city}
                        </p>
                        <p className="text-[#8C6D5E] tabular-nums">{addr.phone}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        {!addr.isDefault && (
                          <button
                            type="button"
                            onClick={() =>
                              setAddresses((prev) =>
                                prev.map((a) => ({ ...a, isDefault: a.id === addr.id }))
                              )
                            }
                            className="text-[11px] font-semibold text-[#5A2E1B] hover:underline cursor-pointer"
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setAddresses((prev) => prev.filter((a) => a.id !== addr.id))
                          }
                          aria-label={`Remove ${addr.label}`}
                          className="rounded-lg p-1.5 text-[#8C6D5E] hover:bg-[#FDE9E7] hover:text-[#B94A3E] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-[#EAD8C6] bg-[#FFFDF9] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#EFE2D3] pb-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#3B2117] tabular-nums">
                  Order {selectedOrder.id}
                </h3>
                <p className="text-xs text-[#8C6D5E] tabular-nums">
                  {selectedOrder.date} • {selectedOrder.paymentMethod}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="rounded-lg p-1.5 text-[#7A5B4C] hover:bg-[#F1DFD0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {selectedOrder.items.map((item, i) => (
                <div
                  key={`${item.name}-${i}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#EFE2D3] bg-white p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-12 w-12 shrink-0 rounded-lg overflow-hidden bg-[#F7EBDD]">
                      <LuxuryImage src={item.image} alt={item.name} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#3B2117]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#8C6D5E]">
                        {item.variant} × {item.qty}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#3B2117] tabular-nums">
                    {formatPkr(item.pricePkr * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#FAF4ED] p-3.5 text-xs space-y-1">
              <p className="font-semibold text-[#3B2117]">Delivery Address</p>
              <p className="text-[#7A5B4C]">{selectedOrder.address}</p>
            </div>

            <div className="flex items-center justify-between border-t border-[#EFE2D3] pt-3">
              <span className="text-xs font-semibold text-[#7A5B4C]">Total Paid</span>
              <span className="text-base font-bold text-[#3B2117] tabular-nums">
                {formatPkr(selectedOrder.totalPkr)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  ExternalLink,
  FileText,
  FolderOpen,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Layers,
  LogOut,
  ImagePlus,
  Menu,
  MessageSquare,
  Package,
  Search,
  Settings,
  Sparkles,
  ShoppingCart,
  Tag,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { ADMIN_IMAGES, formatAdminPkr } from '@/data/adminMockData';
import { AdminBrandLogo } from './AdminBrandLogo';

const NAV_GROUPS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    items: [{ label: 'Dashboard', href: '/admin', icon: Home }],
  },
  {
    id: 'product-management',
    label: 'Product Management',
    icon: Package,
    items: [
      { label: 'All Products', href: '/admin/products', icon: Package },
      { label: 'Featured Products', href: '/admin/featured-products', icon: Sparkles },
      { label: 'Categories', href: '/admin/categories', icon: FolderOpen },
      { label: 'Collections', href: '/admin/collections', icon: Layers },
      { label: 'Inventory', href: '/admin/inventory', icon: Boxes },
    ],
  },
  {
    id: 'bridal-management',
    label: 'Bridal Management',
    icon: Crown,
    items: [
      { label: 'Bridal Overview', href: '/admin/bridal', icon: Home },
      { label: 'Bridal Products', href: '/admin/bridal/products', icon: Package },
      { label: 'Bridal Categories', href: '/admin/bridal/categories', icon: FolderOpen },
      { label: 'Wedding Occasions', href: '/admin/bridal/occasions', icon: Sparkles },
      { label: 'Bridal Banners', href: '/admin/bridal/banners', icon: ImageIcon },
    ],
  },
] as const;

const DIRECT_NAV_ITEMS = [
  { label: 'Hero Images', href: '/admin/hero-slides', icon: ImageIcon },
  { label: 'Sale Campaigns', href: '/admin/sale-campaign', icon: Tag },
  { label: 'Discounts & Coupons', href: '/admin/discounts', icon: Tag },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Reviews', href: '/admin/reviews', icon: MessageSquare },
  { label: 'Reports & Analytics', href: '/admin/reports', icon: BarChart3 },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
] as const;

type NavGroupId = (typeof NAV_GROUPS)[number]['id'];

function isNavPathActive(pathname: string, href: string): boolean {
  if (href === '/admin') return pathname === '/admin';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getActiveNavGroup(pathname: string): NavGroupId | null {
  return NAV_GROUPS.find((group) =>
    group.items.some((item) => isNavPathActive(pathname, item.href))
  )?.id ?? null;
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    isAuthenticated,
    authReady,
    logout,
    products,
    orders,
    customers,
    notifications,
    markAllNotificationsRead,
    settings,
    toasts,
    confirmDialog,
    closeConfirm,
  } = useAdmin();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<NavGroupId | null>(() =>
    getActiveNavGroup(pathname)
  );
  const [globalSearch, setGlobalSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  useEffect(() => {
    if (!authReady) return;
    if (pathname === '/admin/login') {
      if (isAuthenticated) router.replace('/admin');
      return;
    }
    if (!isAuthenticated) router.replace('/admin/login');
  }, [authReady, isAuthenticated, pathname, router]);

  useEffect(() => {
    const activeGroup = getActiveNavGroup(pathname);
    setExpandedGroup(activeGroup);
  }, [pathname]);

  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const matchedProducts = products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map((p) => ({
        id: p.id,
        title: p.name,
        meta: `${p.sku} • ${formatAdminPkr(p.salePrice ?? p.price)}`,
        type: 'Product',
        href: `/admin/products/${p.id}/edit`,
      }));

    const matchedOrders = orders
      .filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((o) => ({
        id: o.id,
        title: `${o.id} — ${o.customerName}`,
        meta: `${o.status} • ${formatAdminPkr(o.total)}`,
        type: 'Order',
        href: '/admin/orders',
      }));

    const matchedCustomers = customers
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q)
      )
      .slice(0, 2)
      .map((c) => ({
        id: c.id,
        title: c.name,
        meta: `${c.city} • ${c.totalOrders} orders`,
        type: 'Customer',
        href: '/admin/customers',
      }));

    return [...matchedProducts, ...matchedOrders, ...matchedCustomers];
  }, [globalSearch, products, orders, customers]);

  if (pathname === '/admin/login') {
    return children;
  }

  if (!authReady || !isAuthenticated) {
    return (
      <div
        role="status"
        className="flex min-h-screen items-center justify-center bg-[#FAF4ED] px-4 text-sm text-[#7A5B4C]"
      >
        Verifying administrator access…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF4ED] text-[#3B2117] flex">
      {/* Desktop Fixed Collapsible Mocha Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 bg-gradient-to-b from-[#4E2716] to-[#3B1A0D] text-[#FFF8F1] border-r border-[#3B1A0D] transition-all duration-200 print:hidden ${
          collapsed ? 'w-[78px]' : 'w-[244px]'
        }`}
      >
        <div className="flex items-center justify-between px-4 pt-5 pb-4 border-b border-white/10">
          <Link href="/admin" className="mx-auto flex items-center justify-center">
            <AdminBrandLogo variant="light" size={collapsed ? 'sm' : 'md'} />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="rounded-lg p-1.5 text-[#EAD8C7]/80 hover:bg-white/10 hover:text-white transition"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav aria-label="Admin navigation" className="category-scrollbar flex-1 overflow-y-auto overscroll-contain px-3 py-4">
          <div className="space-y-2">
            {NAV_GROUPS.map((group) => {
              const GroupIcon = group.icon;
              const expanded = expandedGroup === group.id;
              const groupHasActiveItem = group.items.some((item) =>
                isNavPathActive(pathname, item.href)
              );

              return (
                <section key={group.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedGroup(expanded ? null : group.id)}
                    aria-expanded={expanded}
                    aria-controls={`admin-nav-${group.id}`}
                    title={collapsed ? group.label : undefined}
                    className={`flex w-full items-center rounded-lg px-2.5 py-2 text-left transition-colors ${
                      collapsed ? 'justify-center' : 'gap-2.5'
                    } ${
                      groupHasActiveItem
                        ? 'text-[#F2D8A5]'
                        : 'text-[#D2B9A5]/75 hover:bg-white/[0.06] hover:text-[#FFF8F1]'
                    }`}
                  >
                    <GroupIcon className="h-4 w-4 shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-[10px] font-bold uppercase tracking-[0.12em]">
                          {group.label}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </>
                    )}
                  </button>

                  {expanded && (
                    <div
                      id={`admin-nav-${group.id}`}
                      className={`mt-1 space-y-0.5 ${
                        collapsed ? 'px-0.5' : 'ml-3 border-l border-white/10 pl-2.5'
                      }`}
                    >
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        const active = isNavPathActive(pathname, item.href);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            title={collapsed ? item.label : undefined}
                            aria-current={active ? 'page' : undefined}
                            className={`flex items-center rounded-lg py-2 text-[12px] transition-colors ${
                              collapsed ? 'justify-center px-2' : 'gap-2.5 px-2.5'
                            } ${
                              active
                                ? 'bg-gradient-to-r from-[#EED5B7] to-[#D8B878] font-semibold text-[#3B2117] shadow-sm'
                                : 'text-[#F3E6D8]/85 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <ItemIcon className="h-4 w-4 shrink-0" />
                            {!collapsed && <span className="truncate">{item.label}</span>}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
            <div className="space-y-0.5 border-t border-white/10 pt-2">
              {DIRECT_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isNavPathActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? item.label : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center rounded-lg py-2.5 text-[12px] transition-colors ${
                      collapsed ? 'justify-center px-2' : 'gap-2.5 px-2.5'
                    } ${
                      active
                        ? 'bg-gradient-to-r from-[#EED5B7] to-[#D8B878] font-semibold text-[#3B2117] shadow-sm'
                        : 'text-[#F3E6D8]/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            href="/"
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#EAD8C7]/90 hover:bg-white/10 hover:text-white transition ${
              collapsed ? 'justify-center px-2' : ''
            }`}
          >
            <ExternalLink className="h-4 w-4 shrink-0" />
            {!collapsed && <span>View Storefront</span>}
          </Link>
          <button
            type="button"
            onClick={logout}
            title={collapsed ? 'Logout' : undefined}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#F7C5BA] hover:bg-white/10 hover:text-white transition cursor-pointer ${
              collapsed ? 'justify-center px-2' : ''
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex print:hidden lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[#2A150D]/55 backdrop-blur-xs"
          />
          <aside className="relative z-10 flex h-full w-[288px] max-w-[86vw] flex-col bg-gradient-to-b from-[#4E2716] to-[#3B1A0D] text-[#FFF8F1] shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <AdminBrandLogo variant="light" size="md" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-[#EAD8C7] hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Admin navigation" className="category-scrollbar flex-1 overflow-y-auto overscroll-contain px-3 py-4">
              <div className="space-y-2">
                {NAV_GROUPS.map((group) => {
                  const GroupIcon = group.icon;
                  const expanded = expandedGroup === group.id;
                  const groupHasActiveItem = group.items.some((item) =>
                    isNavPathActive(pathname, item.href)
                  );

                  return (
                    <section key={group.id}>
                      <button
                        type="button"
                        onClick={() => setExpandedGroup(expanded ? null : group.id)}
                        aria-expanded={expanded}
                        aria-controls={`mobile-admin-nav-${group.id}`}
                        className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                          groupHasActiveItem
                            ? 'bg-white/[0.08] text-[#F2D8A5]'
                            : 'text-[#D2B9A5]/80 hover:bg-white/[0.06] hover:text-[#FFF8F1]'
                        }`}
                      >
                        <GroupIcon className="h-4 w-4 shrink-0" />
                        <span className="flex-1 text-[11px] font-bold uppercase tracking-[0.12em]">
                          {group.label}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {expanded && (
                        <div
                          id={`mobile-admin-nav-${group.id}`}
                          className="ml-4 mt-1 space-y-0.5 border-l border-white/10 pl-3"
                        >
                          {group.items.map((item) => {
                            const ItemIcon = item.icon;
                            const active = isNavPathActive(pathname, item.href);
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                aria-current={active ? 'page' : undefined}
                                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] transition-colors ${
                                  active
                                    ? 'bg-gradient-to-r from-[#EED5B7] to-[#D8B878] font-semibold text-[#3B2117] shadow-sm'
                                    : 'text-[#F3E6D8]/85 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                <ItemIcon className="h-4 w-4 shrink-0" />
                                <span>{item.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}
                <div className="space-y-0.5 border-t border-white/10 pt-2">
                  {DIRECT_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = isNavPathActive(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-[13px] transition-colors ${
                          active
                            ? 'bg-gradient-to-r from-[#EED5B7] to-[#D8B878] font-semibold text-[#3B2117] shadow-sm'
                            : 'text-[#F3E6D8]/85 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </nav>
            <div className="p-3 border-t border-white/10 space-y-1">
              <Link
                href="/"
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs text-[#EAD8C7] hover:bg-white/10"
              >
                <ExternalLink className="h-4 w-4" />
                <span>View Storefront</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs text-[#F7C5BA] hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          collapsed ? 'lg:pl-[78px]' : 'lg:pl-[244px]'
        }`}
      >
        {/* Top Admin Header */}
        <header className="relative z-20 flex h-16 items-center justify-between gap-3 border-b border-[#EAE0D5] bg-[#FAF4ED] px-4 sm:px-6 print:hidden">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden rounded-xl border border-[#E5D7C8] bg-white p-2 text-[#3B2117] hover:bg-[#F5EBE0]"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Global Search Bar */}
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search anything..."
                className="w-full rounded-xl border border-[#EAE0D5] bg-[#F3EAE0]/85 py-2 pl-10 pr-4 text-sm text-[#3B2117] placeholder:text-[#9B7F71] focus:border-[#D8B878] focus:bg-white focus:outline-none transition"
              />

              {searchFocused && globalSearch.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 rounded-xl border border-[#EAE0D5] bg-white p-2 shadow-xl z-40">
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-3 text-xs text-[#7A5B4C]">
                      No matching products, orders, or customers found.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#F2E8DE]">
                      {searchResults.map((res) => (
                        <button
                          key={`${res.type}-${res.id}`}
                          type="button"
                          onMouseDown={() => {
                            router.push(res.href);
                            setGlobalSearch('');
                          }}
                          className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left hover:bg-[#FAF4ED] transition"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#3B2117]">
                              {res.title}
                            </p>
                            <p className="truncate text-[11px] text-[#7A5B4C] tabular-nums">
                              {res.meta}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-md bg-[#F1DFD0] px-2 py-0.5 text-[10px] font-semibold text-[#5A2E1B]">
                            {res.type}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                className="relative rounded-xl border border-[#EAE0D5] bg-white p-2 text-[#5A3E31] hover:bg-[#F5EBE0] transition cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B94A3E] px-1 text-[10px] font-bold text-white tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#EAE0D5] bg-white p-3 shadow-xl z-40">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#F2E8DE]">
                    <span className="text-xs font-bold text-[#3B2117]">
                      Notifications ({unreadCount} unread)
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-semibold text-[#5A2E1B] hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="mt-2 max-h-72 overflow-y-auto divide-y divide-[#F5ECE2]">
                    {notifications.map((n) => (
                      <Link
                        key={n.id}
                        href={n.href}
                        onClick={() => setNotifOpen(false)}
                        className={`block rounded-lg px-2.5 py-2.5 hover:bg-[#FAF4ED] transition ${
                          !n.read ? 'bg-[#FFF8F1]' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#3B2117]">
                            {n.title}
                          </span>
                          {!n.read && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#D8B878]" />
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#7A5B4C] leading-snug">
                          {n.detail}
                        </p>
                        <p className="mt-1 text-[10px] text-[#9B7F71]">{n.time}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 rounded-xl border border-[#EAE0D5] bg-white py-1.5 pl-1.5 pr-3 hover:bg-[#F5EBE0] transition cursor-pointer"
              >
                <img
                  src={ADMIN_IMAGES.bridalHero}
                  alt={settings.security.adminName}
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 rounded-full object-cover border border-[#D8B878]"
                />
                <span className="hidden sm:inline text-xs font-semibold text-[#3B2117]">
                  Admin
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#7A5B4C]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#EAE0D5] bg-white p-2 shadow-xl z-40">
                  <div className="px-3 py-2 border-b border-[#F2E8DE]">
                    <p className="text-xs font-bold text-[#3B2117]">
                      {settings.security.adminName}
                    </p>
                    <p className="text-[11px] text-[#7A5B4C] truncate">
                      {settings.security.adminEmail}
                    </p>
                  </div>
                  <div className="py-1 space-y-0.5">
                    <Link
                      href="/admin/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#3B2117] hover:bg-[#FAF4ED]"
                    >
                      <User className="h-3.5 w-3.5 text-[#7A5B4C]" />
                      Account & Security
                    </Link>
                    <Link
                      href="/"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#3B2117] hover:bg-[#FAF4ED]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#7A5B4C]" />
                      View Storefront
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#B94A3E] hover:bg-[#B94A3E]/10"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Confirmation Dialog */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/45 px-4 backdrop-blur-xs print:hidden">
          <div className="w-full max-w-md rounded-2xl border border-[#E6D7C8] bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#B94A3E]/12 p-2.5 text-[#B94A3E]">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#3B2117]">
                  {confirmDialog.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#7A5B4C]">
                  {confirmDialog.message}
                </p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={closeConfirm}
                className="rounded-xl border border-[#E4D5C7] px-4 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmDialog.onConfirm();
                  closeConfirm();
                }}
                className="rounded-xl bg-[#B94A3E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C3B30]"
              >
                {confirmDialog.confirmLabel ?? 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 print:hidden">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg ${
                t.tone === 'warning'
                  ? 'border-[#C68A2E]/35 bg-[#FFF9ED] text-[#7D5112]'
                  : 'border-[#5A2E1B]/20 bg-[#3B2117] text-[#FFF8F1]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D8B878]" />
              <span>{t.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

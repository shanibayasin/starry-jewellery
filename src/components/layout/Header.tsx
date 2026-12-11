'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  Star,
  User,
  X,
} from 'lucide-react';
import { CATEGORIES, HOME_CATEGORY_SLUGS, PRODUCTS, formatPkr } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { ZarzaLogo } from '@/components/ui/ZarzaLogo';
import type { Product } from '@/types/store';

const MEGA_MENU_COLUMNS = [
  {
    title: 'Jewelry',
    href: '/category/jewelry',
    items: [
      { label: 'Earrings', href: '/category/earrings' },
      { label: 'Necklaces', href: '/category/necklaces' },
      { label: 'Rings', href: '/category/rings' },
      { label: 'Bracelets', href: '/category/bracelets' },
      { label: 'Bangles', href: '/category/bangles' },
      { label: 'More...', href: '/shop?category=jewelry' },
    ],
  },
  {
    title: 'Bridal & Sets',
    href: '/category/bridal-jewelry-sets',
    items: [
      { label: 'Bridal Jewelry Sets', href: '/category/bridal-jewelry-sets' },
      { label: 'Jewelry Sets', href: '/category/jewelry-sets' },
      { label: 'Nose Pins', href: '/category/nose-pins' },
      { label: 'Anklets', href: '/category/anklets' },
      { label: 'More...', href: '/categories' },
    ],
  },
  {
    title: 'Hair Jewelry & Brooches',
    href: '/category/hair-jewelry',
    items: [
      { label: 'Hair Jewelry', href: '/category/hair-jewelry' },
      { label: 'Brooches', href: '/category/brooches' },
      { label: 'Statement Necklaces', href: '/category/statement-necklaces' },
      { label: 'Bridal Necklaces', href: '/category/bridal-necklaces' },
      { label: 'More...', href: '/categories' },
    ],
  },
  {
    title: 'Rings & Bracelets',
    href: '/category/rings',
    items: [
      { label: 'Rings', href: '/category/rings' },
      { label: 'Bracelets', href: '/category/bracelets' },
      { label: 'Bangles', href: '/category/bangles' },
      { label: 'More...', href: '/categories' },
    ],
  },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, wishlist, setCartDrawerOpen, user } = useStore();
  const {
    hydrated,
    homepageConfig,
    activeStoreCategories,
    publishedProducts,
  } = useStorefrontCms();

  const [searchQuery, setSearchQuery] = useState('');
  const [quickResults, setQuickResults] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'shop' | 'categories' | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  const homeCategories = hydrated && activeStoreCategories.length > 0
    ? activeStoreCategories.slice(0, 8)
    : HOME_CATEGORY_SLUGS.map((slug) =>
        CATEGORIES.find((c) => c.slug === slug)
      ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setQuickResults([]);
      return;
    }

    const lower = q.toLowerCase();
    const cmsMatched = publishedProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.categoryLabel.toLowerCase().includes(lower) ||
        p.shortDescription.toLowerCase().includes(lower)
    );
    if (cmsMatched.length > 0) {
      setQuickResults(cmsMatched.slice(0, 5));
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(q)}&limit=5`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as { products?: Product[] };
          if (Array.isArray(data.products) && data.products.length > 0) {
            setQuickResults(data.products.slice(0, 5));
            return;
          }
        }
      } catch {
        // Fallback to local catalog search
      }

      setQuickResults(
        PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(lower) ||
            p.categoryLabel.toLowerCase().includes(lower) ||
            p.shortDescription.toLowerCase().includes(lower)
        ).slice(0, 5)
      );
    }, 150);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [searchQuery, publishedProducts]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setShowSuggestions(false);
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      router.push('/shop');
    }
  };

  const isHome = pathname === '/';
  const announcementVisible = !hydrated || homepageConfig.announcementBarEnabled;
  const announcementText =
    homepageConfig.announcementBarText ||
    'Free Delivery All Over Pakistan on Orders Above Rs. 3000';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDF3E7]">
      {/* 1. Slim Dark Mocha Announcement Bar */}
      {announcementVisible && (
        <div className="bg-[#522716] text-[#FFF8F1] text-[11px] sm:text-xs">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
            <p className="flex items-center gap-1.5 font-normal tracking-[0.01em] truncate">
              <Star className="w-3 h-3 fill-[#D8B878] text-[#D8B878] shrink-0" />
              <span>{announcementText}</span>
            </p>

            <div className="hidden sm:flex items-center gap-3 text-[11.5px] text-[#F7ECE0] whitespace-nowrap shrink-0">
              <Link href="/account" className="hover:text-[#D8B878] transition-colors">
                Track Order
              </Link>
              <span aria-hidden="true" className="text-[#F7ECE0]/45">|</span>
              <Link href="/about" className="hover:text-[#D8B878] transition-colors">
                Help
              </Link>
              <span aria-hidden="true" className="text-[#F7ECE0]/45">|</span>
              <Link href="/contact" className="hover:text-[#D8B878] transition-colors">
                Contact Us
              </Link>
              <span aria-hidden="true" className="text-[#F7ECE0]/45">|</span>
              <Link href="/admin" className="font-medium text-[#D8B878] hover:text-[#FFF8F1] transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 2. Main Navigation Bar */}
      <div className="relative border-b border-[#EAD6C1]/80 bg-[#FDF3E7]/95 backdrop-blur-md">
        <div ref={navRef} className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[68px] md:h-[74px] xl:h-[78px] flex items-center justify-between gap-2 lg:gap-3 xl:gap-6">
            {/* Left: Hamburger (Mobile) + Brand Logo */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#422014] hover:bg-[#EED5B7]/60 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link href="/" aria-label="STARRY Women’s Jewelry Home" className="py-1">
                <ZarzaLogo variant="dark" size="sm" />
              </Link>
            </div>

            {/* Center: Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex flex-1 items-center justify-center gap-0.5 lg:gap-1 xl:gap-2.5 2xl:gap-4"
            >
              <Link
                href="/"
                className={`px-3 lg:px-4 xl:px-5 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isHome
                    ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold'
                    : 'text-[#462417] hover:bg-[#EED5B7]/60'
                }`}
              >
                Home
              </Link>

              {/* Shop All Mega-Menu Trigger */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'shop' ? null : 'shop'))
                  }
                  aria-expanded={openDropdown === 'shop'}
                  className={`inline-flex items-center gap-0.5 lg:gap-1 px-2.5 lg:px-3 xl:px-3.5 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    openDropdown === 'shop' || pathname === '/shop'
                      ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold'
                      : 'text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50'
                  }`}
                >
                  <span>Shop All</span>
                  <ChevronDown
                    className={`w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#7A5B4C] transition-transform duration-150 ${
                      openDropdown === 'shop' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'shop' && (
                  <div className="absolute left-0 right-0 top-full bg-[#FFFDF9] border-t border-b border-[#EAD8C6] shadow-[0_24px_48px_-18px_rgba(59,33,23,0.22)] z-50">
                    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-7 grid grid-cols-12 gap-6 items-stretch">
                      {/* 4 Category Columns */}
                      <div className="col-span-8 grid grid-cols-4 gap-6 pr-4">
                        {MEGA_MENU_COLUMNS.map((col) => (
                          <div key={col.title} className="space-y-3">
                            <Link
                              href={col.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block text-[13.5px] font-bold text-[#3B2117] hover:text-[#5A2E1B] transition-colors"
                            >
                              {col.title}
                            </Link>
                            <ul className="space-y-2">
                              {col.items.map((item) => (
                                <li key={`${col.title}-${item.label}`}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className="block text-[12.5px] text-[#6D4E3F] hover:text-[#3B2117] hover:translate-x-0.5 transition-all"
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="col-span-4 pt-3 border-t border-[#EFE3D6] flex items-center justify-between">
                          <Link
                            href="/shop"
                            onClick={() => setOpenDropdown(null)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A2E1B] hover:underline"
                          >
                            <span>Browse All Products</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href="/collections/bridal-atelier"
                            onClick={() => setOpenDropdown(null)}
                            className="text-xs font-medium text-[#7A5B4C] hover:text-[#5A2E1B]"
                          >
                            Bridal Atelier →
                          </Link>
                        </div>
                      </div>

                      {/* Right Featured Sale Promo Card ("Up to 50% OFF") */}
                      <div className="col-span-4 rounded-2xl overflow-hidden bg-gradient-to-br from-[#F7E8D7] via-[#F2DEC6] to-[#E9CEAD] border border-[#E5CEB3] p-5 flex items-center justify-between gap-4">
                        <div className="w-28 h-28 rounded-xl overflow-hidden bg-[#FFF8F1] border border-[#E5CEB3] shrink-0 shadow-sm">
                          <LuxuryImage
                            src="/images/gold_bangles_stack_1796227152887.jpg"
                            alt="Festive Gold & Pearl Sale"
                          />
                        </div>
                        <div className="flex-1 min-w-0 space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#6D4E3F]">
                            Festive Edit
                          </p>
                          <p className="font-serif text-xl lg:text-2xl font-bold text-[#3B2117] leading-tight">
                            Up to <span className="block text-2xl lg:text-3xl">50% OFF</span>
                          </p>
                          <Link
                            href="/shop?discount=discounted"
                            onClick={() => setOpenDropdown(null)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5A2E1B] hover:bg-[#3B2117] text-[#FFF8F1] text-xs font-semibold transition-colors whitespace-nowrap"
                          >
                            <span>Shop Now</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Categories Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'categories' ? null : 'categories'))
                  }
                  aria-expanded={openDropdown === 'categories'}
                  className={`inline-flex items-center gap-0.5 lg:gap-1 px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    pathname.startsWith('/category') || pathname === '/categories'
                      ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold'
                      : 'text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50'
                  }`}
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#7A5B4C] transition-transform duration-150 ${
                      openDropdown === 'categories' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'categories' && (
                  <div className="absolute left-0 top-full mt-2 w-64 bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl shadow-xl py-2.5 z-50">
                    {homeCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between px-4 py-2 text-[13px] text-[#3B2117] hover:bg-[#F1DFD0] hover:text-[#5A2E1B] transition-colors"
                      >
                        <span>{cat.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#9B7F71]" />
                      </Link>
                    ))}
                    <div className="my-1.5 border-t border-[#EFE3D6]" />
                    <Link
                      href="/categories"
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0]"
                    >
                      View All Categories →
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/shop?filter=new"
                className="px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50 whitespace-nowrap shrink-0 transition-colors"
              >
                New Arrivals
              </Link>

              <Link
                href="/featured-products"
                className={`px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  pathname.startsWith('/featured-products')
                    ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold'
                    : 'text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50'
                }`}
              >
                Featured
              </Link>

              <Link
                href="/shop?sort=best-selling"
                className="px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50 whitespace-nowrap shrink-0 transition-colors"
              >
                Best Sellers
              </Link>

              <Link
                href="/shop?discount=discounted"
                className="px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50 whitespace-nowrap shrink-0 transition-colors"
              >
                Sale
              </Link>
            </nav>

            {/* Right: Search Input + Wishlist, Account, Cart Icons */}
            <div className="flex items-center gap-2 sm:gap-2.5 xl:gap-4 shrink-0">
              {/* Desktop Pill Search Input */}
              <div className="relative hidden min-[960px]:block w-[155px] lg:w-[178px] xl:w-[235px]">
                <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                  <input
                    id="starry-desktop-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
                    placeholder="Search for products..."
                    aria-label="Search STARRY products"
                    className="w-full h-[36px] xl:h-[42px] pl-3.5 xl:pl-5 pr-8 xl:pr-10 text-xs xl:text-[13px] bg-[#FCF7F0] border border-[#DFC7AE] rounded-full text-[#3E1F13] placeholder:text-[#8E7161] focus:border-[#5A2E1B] focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Submit search"
                    className="absolute right-2.5 xl:right-3.5 text-[#8E7161] hover:text-[#5A2E1B] cursor-pointer"
                  >
                    <Search className="w-[15px] h-[15px] xl:w-[18px] xl:h-[18px] stroke-[1.6]" />
                  </button>
                </form>

                {showSuggestions && quickResults.length > 0 && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-[#FFFFFF] border border-[#E5D0BC] rounded-xl shadow-xl z-50 overflow-hidden">
                    <div className="divide-y divide-[#F1DFD0]">
                      {quickResults.map((item) => (
                        <Link
                          key={item.id}
                          href={`/product/${item.slug}`}
                          onClick={() => setShowSuggestions(false)}
                          className="flex items-center gap-3 p-2.5 hover:bg-[#FFF8F1] transition-colors"
                        >
                          <div className="w-11 h-11 rounded-lg overflow-hidden bg-[#F1DFD0] shrink-0">
                            <LuxuryImage src={item.image} alt={item.name} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#3B2117] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#7A5B4C] tabular-nums">
                              {item.categoryLabel} · {formatPkr(item.pricePkr)}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#7A5B4C] shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Compact Search Trigger (below 960px) */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen((v) => !v)}
                aria-label="Search products"
                className="min-[960px]:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#462417] hover:bg-[#EED5B7]/60 transition-colors cursor-pointer"
              >
                <Search className="w-[19px] h-[19px] stroke-[1.6]" />
              </button>

              {/* Wishlist Icon */}
              <Link
                href="/wishlist"
                aria-label={`Wishlist (${wishlist.length} items)`}
                className="relative inline-flex items-center justify-center p-1 rounded-full text-[#462417] hover:text-[#5A2E1B] transition-colors"
              >
                <Heart className="w-[19px] h-[19px] xl:w-[22px] xl:h-[22px] stroke-[1.5]" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#522716] text-[#FFF8F1] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account Icon */}
              <Link
                href="/account"
                aria-label={user ? `My Account (${user.name})` : 'My Account'}
                className="inline-flex items-center justify-center p-1 rounded-full text-[#462417] hover:text-[#5A2E1B] transition-colors"
              >
                <User className="w-[19px] h-[19px] xl:w-[22px] xl:h-[22px] stroke-[1.5]" />
              </Link>

              {/* Cart Icon with Count */}
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                aria-label={`Shopping cart (${cartCount} items)`}
                className="relative inline-flex items-center justify-center p-1 rounded-full text-[#462417] hover:text-[#5A2E1B] transition-colors cursor-pointer mr-1"
              >
                <ShoppingCart className="w-[19px] h-[19px] xl:w-[22px] xl:h-[22px] stroke-[1.5]" />
                <span className="absolute -top-2 -right-2 min-w-[19px] h-[19px] px-1 rounded-full bg-[#522716] text-[#FFF8F1] text-[10.5px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Compact Search Bar Drawer (below 960px) */}
        {mobileSearchOpen && (
          <div className="min-[960px]:hidden border-t border-[#EAD9C7] bg-[#F1DFD0]/70 px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="max-w-lg mx-auto flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#7A5B4C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search women’s jewelry..."
                  autoFocus
                  className="w-full h-10 pl-10 pr-4 text-sm bg-[#FFFFFF] border border-[#E2CDB8] rounded-full text-[#3B2117]"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-4 text-xs font-semibold bg-[#5A2E1B] text-[#FFF8F1] rounded-full whitespace-nowrap shrink-0"
              >
                Find
              </button>
            </form>
          </div>
        )}

        {/* Mobile Slide-Down Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#EAD9C7] bg-[#FFF8F1] max-h-[82vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-4">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#7A5B4C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for products..."
                    className="w-full h-10 pl-10 pr-4 text-sm bg-[#FFFFFF] border border-[#E2CDB8] rounded-full text-[#3B2117]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 px-4 text-xs font-semibold bg-[#5A2E1B] text-[#FFF8F1] rounded-full"
                >
                  Search
                </button>
              </form>

              <nav className="flex flex-col divide-y divide-[#EAD9C7]/60 text-sm font-medium text-[#3B2117]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>Home</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>Shop All</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/shop?filter=new"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>New Arrivals</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/featured-products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>Featured</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/shop?sort=best-selling"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>Best Sellers</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/shop?discount=discounted"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>Sale</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>My Account</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between hover:text-[#5A2E1B]"
                >
                  <span>Shopping Cart ({cartCount})</span>
                  <ArrowRight className="w-4 h-4 text-[#7A5B4C]" />
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 flex items-center justify-between text-[#5A2E1B] font-semibold"
                >
                  <span>Admin Dashboard</span>
                  <ArrowRight className="w-4 h-4 text-[#5A2E1B]" />
                </Link>
              </nav>

              <div className="pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A5B4C] mb-2">
                  Categories
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {homeCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 text-xs font-medium bg-[#F1DFD0]/75 text-[#3B2117] rounded-lg hover:bg-[#F1DFD0]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

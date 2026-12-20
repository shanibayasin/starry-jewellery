'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { PRODUCTS, formatPkr } from '@/data/catalog';
import { CATEGORY_SYNC_EVENT } from '@/lib/categorySync';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { MenuData } from '@/types/menu';
import type { Product } from '@/types/store';

const FALLBACK_MENU_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'shop-all', label: 'Shop All Jewellery', href: '/shop' },
  { id: 'new-arrivals', label: 'New Arrivals', href: '/shop?filter=new' },
  { id: 'featured', label: 'Featured', href: '/featured-products' },
  { id: 'best-sellers', label: 'Best Sellers', href: '/shop?sort=best-selling' },
  { id: 'bridal', label: 'Bridal Collection', href: '/collections/bridal' },
  { id: 'sale', label: 'Sale', href: '/sale' },
];

function SplitFlapDigit({ digit }: { digit: string }) {
  const [displayDigit, setDisplayDigit] = useState(digit);
  const [prevDigit, setPrevDigit] = useState(digit);
  const [flipId, setFlipId] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const latestRef = useRef(digit);

  useEffect(() => {
    if (digit !== latestRef.current) {
      setPrevDigit(latestRef.current);
      latestRef.current = digit;
      setDisplayDigit(digit);
      setFlipId((id) => id + 1);
      setIsFlipping(true);
    }
  }, [digit]);

  useEffect(() => {
    if (!isFlipping) return;
    const timeout = window.setTimeout(() => {
      setPrevDigit(latestRef.current);
      setIsFlipping(false);
    }, 560);
    return () => window.clearTimeout(timeout);
  }, [isFlipping, flipId]);

  const cardSize =
    'w-[22px] sm:w-[25px] h-[30px] sm:h-[34px] text-[18px] sm:text-[21px] font-bold text-[#111111] tabular-nums leading-none';

  return (
    <div
      className={`flip-card-3d relative select-none overflow-hidden rounded-[5px] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.48)] ring-1 ring-black/10 ${cardSize}`}
    >
      <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-gradient-to-b from-white to-[#F7F7F7]">
        <div className="flex h-[200%] w-full items-center justify-center">{displayDigit}</div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-gradient-to-b from-[#F5F5F5] to-[#E8E8E8]">
        <div className="-translate-y-1/2 flex h-[200%] w-full items-center justify-center">
          {isFlipping ? prevDigit : displayDigit}
        </div>
      </div>
      {isFlipping && (
        <div key={flipId}>
          <div className="flip-flap-top absolute inset-x-0 top-0 z-20 h-1/2 overflow-hidden bg-gradient-to-b from-white to-[#F4F4F4]">
            <div className="flex h-[200%] w-full items-center justify-center">{prevDigit}</div>
            <div className="flip-flap-top-shade pointer-events-none absolute inset-0 bg-black" />
          </div>
          <div className="flip-flap-bottom absolute inset-x-0 bottom-0 z-30 h-1/2 overflow-hidden bg-gradient-to-b from-[#F5F5F5] to-[#E9E9E9]">
            <div className="-translate-y-1/2 flex h-[200%] w-full items-center justify-center">
              {displayDigit}
            </div>
            <div className="flip-flap-bottom-shade pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/15" />
          </div>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-40 h-px -translate-y-px bg-[#9E9E9E]/65 shadow-[0_1px_0_rgba(255,255,255,0.65)]"
      />
    </div>
  );
}

function FlipUnit({ label, value }: { label: string; value: number }) {
  const digits = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center leading-none">
      <span className="mb-1 text-[9px] font-medium tracking-normal text-white/95 sm:text-[10px]">
        {label}
      </span>
      <div className="flex items-center gap-[2px]">
        {digits.split('').map((digit, index) => (
          <SplitFlapDigit key={index} digit={digit} />
        ))}
      </div>
    </div>
  );
}

function FlipColon() {
  return (
    <div
      aria-hidden="true"
      className="flex select-none flex-col items-center justify-center gap-[5px] px-px pt-[13px] sm:pt-[14px]"
    >
      <span className="h-[3px] w-[3px] rounded-full bg-[#111111] sm:h-[3.5px] sm:w-[3.5px]" />
      <span className="h-[3px] w-[3px] rounded-full bg-[#111111] sm:h-[3.5px] sm:w-[3.5px]" />
    </div>
  );
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, setCartDrawerOpen, user } = useStore();
  const { hydrated, activeStoreCategories, publishedProducts, homepageConfig } =
    useStorefrontCms();

  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerCatsExpanded, setDrawerCatsExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickResults, setQuickResults] = useState<Product[]>([]);
  const [menuData, setMenuData] = useState<MenuData | null>(null);
  const [menuDataError, setMenuDataError] = useState<string | null>(null);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('PKR');
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  const searchBarRef = useRef<HTMLDivElement>(null);

  const homeCategories = hydrated
    ? activeStoreCategories.filter((category) => category.showInMenu !== false)
    : [];
  const menuCategories = menuData
    ? menuData.categories.filter(
        (category) => category.isActive !== false && category.showInMenu !== false
      )
    : homeCategories;
  const menuLinks = FALLBACK_MENU_LINKS;
  const configuredAnnouncement = homepageConfig.announcementBarText.trim();
  const announcementMessages = [
    pathname === '/'
      ? '✦ Discover the Starry Jewellery collection • Complimentary Express Shipping • Shop Now ↗'
      : configuredAnnouncement || 'Discover the Starry Jewellery collection',
  ];
  const activeAnnouncementIndex = announcementIndex % announcementMessages.length;
  const isHomePage = pathname === '/';

  useEffect(() => {
    if (!homepageConfig.announcementBarEnabled) return;
    const timer = window.setInterval(() => {
      setAnnouncementIndex((current) => (current + 1) % announcementMessages.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [homepageConfig.announcementBarEnabled, announcementMessages.length]);

  useEffect(() => {
    if (!currencyOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[aria-haspopup="menu"]') && !target.closest('[role="menu"]')) {
        setCurrencyOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCurrencyOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [currencyOpen]);

  useEffect(() => {
    let controller = new AbortController();
    const loadMenu = () => {
      controller.abort();
      controller = new AbortController();
      void fetch('/api/menu', { cache: 'no-store', signal: controller.signal })
        .then(async (response) => {
          if (!response.ok) throw new Error(`Menu request failed with HTTP ${response.status}.`);
          return (await response.json()) as MenuData;
        })
        .then((data) => {
          if (!controller.signal.aborted) {
            setMenuData(data);
            setMenuDataError(null);
          }
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          setMenuDataError(
            error instanceof Error ? error.message : 'Could not load storefront menu.'
          );
        });
    };

    loadMenu();
    window.addEventListener(CATEGORY_SYNC_EVENT, loadMenu);
    return () => {
      controller.abort();
      window.removeEventListener(CATEGORY_SYNC_EVENT, loadMenu);
    };
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
    setCurrencyOpen(false);
  }, [pathname]);

  useEffect(() => {
    const query = searchQuery.trim();
    if (!query) {
      setQuickResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const cmsMatches = publishedProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.categoryLabel.toLowerCase().includes(lowerQuery) ||
        product.shortDescription.toLowerCase().includes(lowerQuery)
    );
    if (cmsMatches.length > 0 || hydrated) {
      setQuickResults(cmsMatches.slice(0, 6));
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/products?q=${encodeURIComponent(query)}&limit=6`, {
          signal: controller.signal,
        });
        if (response.ok) {
          const data = (await response.json()) as { products?: Product[] };
          if (Array.isArray(data.products)) {
            setQuickResults(data.products.slice(0, 6));
            return;
          }
        }
      } catch {
        if (controller.signal.aborted) return;
      }

      setQuickResults(
        PRODUCTS.filter(
          (product) =>
            product.name.toLowerCase().includes(lowerQuery) ||
            product.categoryLabel.toLowerCase().includes(lowerQuery) ||
            product.shortDescription.toLowerCase().includes(lowerQuery)
        ).slice(0, 6)
      );
    }, 150);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [searchQuery, publishedProducts, hydrated]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    setSearchOpen(false);
    setDrawerOpen(false);
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop');
  };


  return (
    <header
      className={
        isHomePage
          ? 'relative z-40 w-full bg-white'
          : 'relative z-40 w-full bg-white'
      }
    >
      {isHomePage && (
        null
      )}
      {homepageConfig.announcementBarEnabled && (
        <div
          aria-label="Store announcements"
          className={
            isHomePage
              ? 'flex h-8 items-center justify-center bg-[#F3E7D2] px-3 text-[#4C4034] sm:h-10'
              : 'flex h-10 items-center justify-center bg-[#111111] px-3 text-white sm:h-11'
          }
        >
          <div className="flex w-full max-w-[1380px] items-center justify-between sm:px-6 lg:px-10">
            <button
              type="button"
              onClick={() =>
                setAnnouncementIndex(
                  (current) =>
                    (current - 1 + announcementMessages.length) % announcementMessages.length
                )
              }
              aria-label="Previous announcement"
              className="hidden h-8 w-8 shrink-0 items-center justify-center text-white/75 transition-colors hover:text-white sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <p
              key={activeAnnouncementIndex}
              aria-live="polite"
              className="px-2 text-center text-[11px] font-semibold uppercase tracking-[0.04em] sm:text-sm"
            >
              {isHomePage ? (
                <>
                  <span>✦ Discover the Starry Jewellery collection</span>
                  <span className="hidden sm:inline"> • Complimentary Express Shipping</span>
                  <span> • Shop Now ↗</span>
                </>
              ) : (
                announcementMessages[activeAnnouncementIndex]
              )}
            </p>
            <button
              type="button"
              onClick={() =>
                setAnnouncementIndex((current) => (current + 1) % announcementMessages.length)
              }
              aria-label="Next announcement"
              className="hidden h-8 w-8 shrink-0 items-center justify-center text-white/75 transition-colors hover:text-white sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}


      {!isHomePage && (
      <div className="bg-white px-3 py-0 sm:px-[30px]">
        <div className="grid h-[34px] grid-cols-[1fr_auto_1fr] items-center bg-[#F4EBDD] px-3 text-[9px] text-[#3B2117] sm:h-[44px] sm:px-8 sm:text-[13px] lg:px-[4.5%]">
          <div className="flex min-w-0 items-center gap-2 truncate sm:gap-7">
            <Link
              href="/shipping-returns"
              className="whitespace-nowrap transition-colors hover:text-[#7A2021]"
            >
              Shipping information
            </Link>
            <span aria-hidden="true" className="h-4 w-px shrink-0 bg-[#D8B878] sm:h-6" />
            <Link
              href="/shipping-returns"
              className="hidden whitespace-nowrap transition-colors hover:text-[#7A2021] sm:inline"
            >
              Worldwide shipping
            </Link>
          </div>

          <div className="relative flex h-full shrink-0 items-center">
            <button
              type="button"
              onClick={() => setCurrencyOpen((open) => !open)}
              aria-expanded={currencyOpen}
              aria-haspopup="menu"
              className="inline-flex h-full items-center gap-1 border-x border-[#E2D6C6] px-3 font-semibold text-[#2A1D17] transition-colors hover:bg-[#EFE5D7] sm:px-6"
            >
              <span>{selectedCurrency}</span>
              <ChevronDown className="h-3 w-3 text-[#8E6F36]" />
            </button>
            {currencyOpen && (
              <div
                role="menu"
                className="absolute left-1/2 top-full z-50 mt-1 w-56 -translate-x-1/2 overflow-hidden rounded-[6px] border border-[#E5D7C6] bg-white py-1 text-[12px] text-[#5C4A40] shadow-lg"
              >
                {[
                  ['PKR', 'Pakistani Rupee'],
                  ['USD', 'US Dollar'],
                  ['GBP', 'British Pound'],
                ].map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSelectedCurrency(code);
                      setCurrencyOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[#F7F1E6] ${
                      selectedCurrency === code ? 'font-semibold text-[#2A1D17]' : ''
                    }`}
                  >
                    <span>{code}</span>
                    <span className="text-[10px] text-[#8E7769]">{label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-self-end gap-1 whitespace-nowrap font-semibold text-[#2A1D17] underline decoration-[#C8B7A6] underline-offset-4 transition-colors hover:text-[#7A2021]"
          >
            <span className="hidden sm:inline">Contact Us</span>
            <span className="sm:hidden">Contact</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
      )}

      <div
        ref={searchBarRef}
        className={
          isHomePage
            ? 'relative border-b border-[#EEE5D8] bg-white text-[#2A1D17]'
            : 'relative rounded-b-[24px] border-b border-[#EFE7DC] bg-white shadow-[0_6px_22px_-16px_rgba(43,34,29,0.18)]'
        }
      >
        <div className="mx-auto max-w-[1800px] px-4 sm:px-8 lg:px-14">
          <div className={isHomePage ? 'relative grid h-[64px] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:flex sm:h-[72px] sm:justify-between sm:gap-4' : 'flex h-[64px] items-center justify-between gap-4 sm:h-[104px]'}>
            <div className="flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                className={
                  isHomePage
                    ? '-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-[6px] text-[#2A1D17] transition-colors hover:bg-[#F6EFE5]'
                    : '-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-[6px] text-[#2A1D17] transition-colors hover:bg-[#F6EFE5]'
                }
              >
                <span className="flex flex-col items-center">
                  <Menu className="h-5 w-5 stroke-[1.6] sm:h-6 sm:w-6" />
                  {isHomePage && (
                    <span className="mt-0.5 text-[8px] leading-none tracking-[0.08em] sm:hidden">MENU</span>
                  )}
                </span>
              </button>
              <Link
                href="/"
                aria-label="Starry Jewels and Accessories home"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 py-1 sm:static sm:left-auto sm:top-auto sm:translate-x-0 sm:translate-y-0"
              >
                <Image
                  src="/logo.png"
                  alt="starry"
                  width={2167}
                  height={726}
                  priority
                  className="h-[44px] w-auto object-contain sm:h-[64px]"
                />
              </Link>
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden flex-1 items-center justify-center gap-5 xl:flex"
            >
              {menuLinks.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="whitespace-nowrap text-[13px] font-medium text-[#2A1D17] transition-colors hover:text-[#7A2021]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-5">
              {isHomePage && (
                <span className="hidden items-center gap-1 text-[12px] font-medium sm:inline-flex">
                  PKR (Rs.)
                  <ChevronDown className="h-3 w-3" />
                </span>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen((open) => !open)}
                aria-label="Search products"
                aria-expanded={searchOpen}
                className={
                  isHomePage
                    ? 'inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] transition-colors hover:bg-[#F6EFE5] sm:h-11 sm:w-11'
                    : 'inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] transition-colors hover:bg-[#F6EFE5] hover:text-[#7A2021] sm:h-11 sm:w-11'
                }
              >
                {searchOpen ? (
                  <X className="h-[19px] w-[19px] stroke-[1.6] sm:h-6 sm:w-6" />
                ) : (
                  <Search className="h-[19px] w-[19px] stroke-[1.6] sm:h-6 sm:w-6" />
                )}
              </button>
              <Link
                href="/account"
                aria-label={user ? `My Account (${user.name})` : 'My Account'}
                className={
                  isHomePage
                    ? 'inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] transition-colors hover:bg-[#F6EFE5] sm:h-11 sm:w-11'
                    : 'inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] transition-colors hover:bg-[#F6EFE5] hover:text-[#7A2021] sm:h-11 sm:w-11'
                }
              >
                <User className="h-[19px] w-[19px] stroke-[1.5] sm:h-6 sm:w-6" />
              </Link>
              {isHomePage && (
                <Link
                  href="/wishlist"
                  aria-label="Wishlist"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] transition-colors hover:bg-[#F6EFE5] sm:h-11 sm:w-11"
                >
                  <Heart className="h-[21px] w-[21px] stroke-[1.5]" />
                </Link>
              )}
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                aria-label={`Cart (${cartCount} items)`}
                className={
                  isHomePage
                    ? 'relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] transition-colors hover:bg-[#F6EFE5] sm:h-11 sm:w-11'
                    : 'relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] transition-colors hover:bg-[#F6EFE5] hover:text-[#7A2021] sm:h-11 sm:w-11'
                }
              >
                <ShoppingBag className="h-[19px] w-[19px] stroke-[1.5] sm:h-6 sm:w-6" />
                {cartCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#5D0B12] px-1 text-[9.5px] font-bold tabular-nums text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-[#EAE0D2] bg-[#FAF6F0] px-4 py-3.5 shadow-md">
            <div className="mx-auto max-w-2xl">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A5B4C]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search pearl jhumkas, bridal sets, rings, necklaces..."
                    aria-label="Search Starry products"
                    autoFocus
                    className="h-10 w-full rounded-[4px] border border-[#DFD2C3] bg-white pl-10 pr-4 text-sm text-[#2A1D17] placeholder:text-[#8E7769] focus:border-[#5D0B12] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 shrink-0 whitespace-nowrap rounded-[4px] bg-[#2B221D] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5D0B12]"
                >
                  Search
                </button>
              </form>

              {quickResults.length > 0 && (
                <div className="mt-2.5 divide-y divide-[#F3ECE3] overflow-hidden rounded-[4px] border border-[#EAE0D2] bg-white shadow-sm">
                  {quickResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2.5 transition-colors hover:bg-[#FAF6F0]"
                    >
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[4px] bg-[#F5EDE1]">
                        <LuxuryImage src={product.image} alt={product.name} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#2A1D17]">
                          {product.name}
                        </p>
                        <p className="text-[11px] tabular-nums text-[#7A5B4C]">
                          {product.categoryLabel} · {formatPkr(product.pricePkr)}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#7A5B4C]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Store navigation">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#1B120E]/45 backdrop-blur-xs"
          />
          <aside className="relative z-10 flex h-full w-full max-w-[340px] flex-col overflow-y-auto border-r border-[#E6DCD0] bg-[#FFFDF9] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAE0D2] px-5 py-4">
              <Link href="/" onClick={() => setDrawerOpen(false)} aria-label="starry home">
                <Image
                  src="/logo.png"
                  alt="starry"
                  width={2167}
                  height={726}
                  className="h-[46px] w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#2A1D17] hover:bg-[#F6EFE5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 p-5">
              {menuData?.settings.isEnabled !== false &&
                (menuData?.settings.showSearch ?? true) && (
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A5B4C]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search for products..."
                    aria-label="Search for products"
                    className="h-10 w-full rounded-[4px] border border-[#E2D6C6] bg-white pl-10 pr-3 text-sm text-[#2A1D17]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 rounded-[4px] bg-[#2B221D] px-4 text-xs font-semibold text-white"
                >
                  Search
                </button>
              </form>
              )}

              {menuData?.settings.isEnabled === false ? (
                <p className="rounded-[4px] bg-[#F7F1E6] px-3 py-3 text-xs text-[#7A5B4C]">
                  The store menu is temporarily unavailable.
                </p>
              ) : (
              <>
              {menuData?.settings.showQuickLinks !== false && (
              <nav aria-label="Quick links" className="flex flex-col divide-y divide-[#EFE7DC] text-[14px] font-medium text-[#2A1D17]">
                {menuLinks.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between py-3 transition-colors hover:text-[#7A2021]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#8E7769]" />
                  </Link>
                ))}
              </nav>
              )}

              {menuData?.settings.showCategories !== false && <div>
                <button
                  type="button"
                  onClick={() => setDrawerCatsExpanded((expanded) => !expanded)}
                  aria-expanded={drawerCatsExpanded}
                  className="mb-3 flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B4C]"
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      drawerCatsExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {drawerCatsExpanded && (
                  <div className="grid grid-cols-2 gap-2">
                    {menuCategories.slice(0, 12).map((category) => (
                      <Link
                        key={category.slug}
                        href={`/category/${category.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="truncate rounded-[4px] bg-[#F7F1E6] px-3 py-2 text-xs font-medium text-[#2A1D17] transition-colors hover:bg-[#EFE3D2]"
                      >
                        {category.name}
                      </Link>
                    ))}
                    <Link
                      href="/categories"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-[4px] bg-[#F7F1E6] px-3 py-2 text-xs font-semibold text-[#5A2E1B] transition-colors hover:bg-[#EFE3D2]"
                    >
                      View all categories
                    </Link>
                  </div>
                )}
              </div>}
              </>
              )}

              {menuDataError && (
                <p role="status" className="text-[11px] text-[#8C6D5E]">
                  Showing the default menu while the saved menu is unavailable.
                </p>
              )}

              <div className="space-y-2 border-t border-[#EAE0D2] pt-4 text-xs text-[#5C4A40]">
                <Link
                  href="/track-order"
                  onClick={() => setDrawerOpen(false)}
                  className="block py-1.5 hover:text-[#2A1D17]"
                >
                  Track Order
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="block py-1.5 hover:text-[#2A1D17]"
                >
                  Store Locations &amp; Support
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Search,
  User,
  X,
} from 'lucide-react';
import { PRODUCTS, formatPkr } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { Product } from '@/types/store';
import type { SaleCampaign } from '@/types/saleCampaign';

type HeaderCampaign = Pick<
  SaleCampaign,
  'title' | 'discountText' | 'buttonText' | 'buttonLink' | 'endsAt'
>;

const FALLBACK_SALE_END_AT = Date.parse('2026-12-31T23:59:00+05:00');
const FALLBACK_SALE_CAMPAIGN: HeaderCampaign = {
  title: '12.12 Sale',
  discountText: 'upto 24% Off',
  buttonText: 'Shop Now',
  buttonLink: '/sale',
  endsAt: new Date(FALLBACK_SALE_END_AT).toISOString(),
};

const FALLBACK_MENU_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'shop-all', label: 'Shop All Jewellery', href: '/shop' },
  { id: 'new-arrivals', label: 'New Arrivals', href: '/shop?filter=new' },
  { id: 'featured', label: 'Featured', href: '/featured-products' },
  { id: 'best-sellers', label: 'Best Sellers', href: '/shop?sort=best-selling' },
  { id: 'bridal', label: 'Bridal Collection', href: '/collections/bridal' },
  { id: 'wishlist', label: 'Wishlist', href: '/wishlist' },
  { id: 'account', label: 'My Account', href: '/account' },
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
    'w-[14px] sm:w-[21px] h-[20px] sm:h-[28px] text-[10px] sm:text-[16px] font-bold text-[#111111] tabular-nums leading-none';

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
      <span className="mb-1 hidden text-[8px] font-medium tracking-normal text-white/90 sm:block sm:text-[9px]">
        {label}
      </span>
      <div className="flex items-center gap-px">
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
      className="flex select-none flex-col items-center justify-center gap-[4px] px-0 pt-[9px] sm:px-px sm:pt-[12px]"
    >
      <span className="h-[2.5px] w-[2.5px] rounded-full bg-white/90 sm:h-[3px] sm:w-[3px]" />
      <span className="h-[2.5px] w-[2.5px] rounded-full bg-white/90 sm:h-[3px] sm:w-[3px]" />
    </div>
  );
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, setCartDrawerOpen, user } = useStore();
  const {
    hydrated,
    activeStoreCategories,
    publishedProducts,
    homepageConfig,
    menuData,
    menuDataError,
  } = useStorefrontCms();

  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerCatsExpanded, setDrawerCatsExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickResults, setQuickResults] = useState<Product[]>([]);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('PKR');
  const [saleCampaign, setSaleCampaign] = useState<HeaderCampaign | null>(
    FALLBACK_SALE_CAMPAIGN
  );
  const [remainingSaleSeconds, setRemainingSaleSeconds] = useState<number | null>(null);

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
  const isHomePage = pathname === '/';
  const saleMessageClassName =
    'whitespace-nowrap text-[12px] font-medium leading-none sm:text-sm lg:text-[18px]';

  useEffect(() => {
    if (!homepageConfig.announcementBarEnabled) {
      setSaleCampaign(null);
      return;
    }
    const controller = new AbortController();

    const loadSaleCampaign = async () => {
      try {
        const response = await fetch('/api/sale-campaign', {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Sale campaign request failed with status ${response.status}.`);
        }

        const campaign = (await response.json()) as SaleCampaign | null;
        if (campaign) {
          if (!Number.isFinite(Date.parse(campaign.endsAt))) {
            throw new Error('The active sale campaign has an invalid end date.');
          }
        }
        setSaleCampaign(campaign ?? FALLBACK_SALE_CAMPAIGN);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error('Failed to load the active sale campaign for the header.', error);
        setSaleCampaign(FALLBACK_SALE_CAMPAIGN);
      }
    };

    void loadSaleCampaign();
    return () => controller.abort();
  }, [homepageConfig.announcementBarEnabled]);

  useEffect(() => {
    if (!saleCampaign) {
      setRemainingSaleSeconds(null);
      return;
    }
    const saleEndAt = Date.parse(saleCampaign.endsAt);

    const getRemainingSeconds = () =>
      Math.max(0, Math.ceil((saleEndAt - Date.now()) / 1000));
    const initialRemainingSeconds = getRemainingSeconds();
    setRemainingSaleSeconds(initialRemainingSeconds);
    if (initialRemainingSeconds === 0) return;

    const interval = window.setInterval(() => {
      const nextRemainingSeconds = getRemainingSeconds();
      setRemainingSaleSeconds(nextRemainingSeconds);
      if (nextRemainingSeconds === 0) window.clearInterval(interval);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [saleCampaign]);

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
      className="sticky top-0 z-50 w-full bg-white"
    >
      {homepageConfig.announcementBarEnabled && saleCampaign && remainingSaleSeconds !== 0 && (
        <section
          role="region"
          aria-label={`${saleCampaign.title} promotion`}
          className="flex min-h-[48px] items-center justify-center bg-[#D32F2F] px-3 py-1 text-white sm:min-h-[60px] lg:min-h-[69px]"
        >
              <div className="flex w-full max-w-[1380px] flex-wrap items-center justify-center gap-x-1 gap-y-1 sm:gap-x-4 lg:gap-x-5">
            <span className={saleMessageClassName}>
              {saleCampaign.title}
            </span>
            {remainingSaleSeconds !== null && (
              <div
                role="timer"
                aria-label={`${Math.floor(remainingSaleSeconds / 3600)} hours, ${Math.floor((remainingSaleSeconds % 3600) / 60)} minutes, ${remainingSaleSeconds % 60} seconds remaining`}
                className="flex shrink-0 items-end gap-0 sm:gap-1"
              >
                <FlipUnit label="Hours" value={Math.floor(remainingSaleSeconds / 3600)} />
                <FlipColon />
                <FlipUnit
                  label="Minutes"
                  value={Math.floor((remainingSaleSeconds % 3600) / 60)}
                />
                <FlipColon />
                <FlipUnit label="Seconds" value={remainingSaleSeconds % 60} />
              </div>
            )}
            <span className={saleMessageClassName}>
              {saleCampaign.discountText}
            </span>
            <Link
              href={saleCampaign.buttonLink}
              prefetch={false}
              className="inline-flex h-7 items-center justify-center rounded-[4px] bg-white px-3 text-[11px] font-medium text-[#D32F2F] transition-colors hover:bg-[#F1EAE0] sm:min-w-[96px] sm:px-3 sm:text-xs lg:h-[34px] lg:px-5 lg:text-sm"
            >
              {saleCampaign.buttonText}
            </Link>
          </div>
        </section>
      )}


      {(
      <div className="bg-white py-0 lg:px-5">
        <div className="grid min-h-[50px] grid-cols-[auto_minmax(0,1fr)_auto] items-center bg-[#F4EDDF] px-3 text-[9px] text-[#292521] sm:min-h-[48px] sm:grid-cols-[1fr_auto_1fr] sm:px-8 sm:text-[11px] lg:min-h-[44px] lg:grid-cols-[1fr_auto_1fr] lg:gap-5 lg:px-[4.5%] lg:text-[12px]">
          <div className="col-start-2 row-start-1 flex min-w-0 flex-col items-center gap-0 text-center sm:col-start-1 sm:flex-row sm:gap-7 sm:text-left lg:gap-5">
            <Link
              href="/shipping-returns"
              prefetch={isHomePage ? false : undefined}
              className="whitespace-nowrap transition-colors hover:text-[#C6A15B]"
            >
              Delivery across Pakistan
            </Link>
            <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-[#D8B878] sm:block sm:h-6" />
            <Link
              href="/shipping-returns"
              prefetch={isHomePage ? false : undefined}
              className="whitespace-nowrap transition-colors hover:text-[#C6A15B]"
            >
              Worldwide shipping
            </Link>
          </div>

          <div className="relative col-start-1 row-start-1 flex h-full shrink-0 items-center sm:col-start-2">
            <button
              type="button"
              onClick={() => setCurrencyOpen((open) => !open)}
              aria-expanded={currencyOpen}
              aria-haspopup="menu"
              className="inline-flex h-full items-center gap-1 border-x border-[#E2D6C6] px-3 font-semibold text-[#292521] transition-colors hover:bg-[#EFE5D7] sm:px-6"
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
            prefetch={isHomePage ? false : undefined}
            className="col-start-3 row-start-1 inline-flex shrink-0 items-center justify-self-end gap-1 whitespace-nowrap font-semibold text-[#292521] underline decoration-[#C6A15B] underline-offset-4 transition-colors hover:text-[#C6A15B]"
          >
            <MapPin className="h-3 w-3 text-[#8E6F36] sm:hidden" />
            <span className="sm:hidden">Store Locations</span>
            <span className="hidden sm:inline">Store locations</span>
            <ChevronDown className="h-3 w-3 sm:hidden" />
            <ArrowUpRight className="hidden h-3 w-3 sm:block" />
          </Link>
        </div>
      </div>
      )}

      <div
        ref={searchBarRef}
        className="relative rounded-b-[18px] border-b border-[#EEE5D8] bg-white text-[#2A1D17]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative flex h-[64px] items-center justify-between gap-2 sm:h-[76px] sm:gap-4 lg:h-[95px]">
            <div className="flex shrink-0 items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] text-[#2A1D17] transition-colors hover:bg-[#F6EFE5]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="h-6 w-6"
                >
                  <path d="M4 6.5h16M4 12h13M4 17.5h9" />
                </svg>
              </button>
              <Link
                href="/"
                prefetch={isHomePage ? false : undefined}
                aria-label="Starry Jewels and Accessories home"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 py-1 sm:static sm:left-auto sm:top-auto sm:translate-x-0 sm:translate-y-0"
              >
                <Image
                  src="/logo.png"
                  alt="starry"
                  width={1344}
                  height={756}
                  sizes="(max-width: 640px) 82px, (max-width: 1024px) 116px, 180px"
                  quality={85}
                  loading="eager"
                  fetchPriority="low"
                  className="h-[52px] w-auto object-contain sm:h-[64px] lg:h-[96px] lg:-translate-x-8 lg:translate-y-[3px]"
                />
              </Link>
            </div>

            <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((open) => !open)}
                aria-label="Search products"
                aria-expanded={searchOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#292521] transition-colors hover:bg-[#F1EAE0] hover:text-[#C6A15B] sm:h-11 sm:w-11"
              >
                {searchOpen ? (
                  <X className="h-[19px] w-[19px] stroke-[1.6] sm:h-6 sm:w-6" />
                ) : (
                  <Search className="h-5 w-5 stroke-[1.5] sm:h-6 sm:w-6" />
                )}
              </button>
              <Link
                href="/account"
                prefetch={isHomePage ? false : undefined}
                aria-label={user ? `My Account (${user.name})` : 'My Account'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#292521] transition-colors hover:bg-[#F1EAE0] hover:text-[#C6A15B] sm:h-11 sm:w-11"
              >
                <User className="h-[19px] w-[19px] stroke-[1.5] sm:h-6 sm:w-6" />
              </Link>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                aria-label={`Cart (${cartCount} items)`}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#292521] transition-colors hover:bg-[#F1EAE0] hover:text-[#C6A15B] sm:h-11 sm:w-11"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[22px] w-[22px] sm:h-6 sm:w-6"
                >
                  <path d="M6 9h12l1.5 11a2 2 0 0 1-2 2.2h-11a2 2 0 0 1-2-2.2L6 9Z" />
                  <path d="M9 9V7a3 3 0 0 1 6 0v2" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C6A15B] px-1 text-[9.5px] font-bold tabular-nums text-[#292521]">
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
                    className="h-10 w-full rounded-[4px] border border-[#DFD2C3] bg-white pl-10 pr-4 text-sm text-[#292521] placeholder:text-[#716B64] focus:border-[#C6A15B] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 shrink-0 whitespace-nowrap rounded-[4px] bg-[#292521] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#C6A15B]"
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
                      prefetch={isHomePage ? false : undefined}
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
              <Link
                href="/"
                prefetch={isHomePage ? false : undefined}
                onClick={() => setDrawerOpen(false)}
                aria-label="starry home"
              >
                <Image
                  src="/logo.png"
                  alt="starry"
                  width={1344}
                  height={756}
                  sizes="82px"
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
                    prefetch={isHomePage ? false : undefined}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between py-3 transition-colors hover:text-[#C6A15B]"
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
                        prefetch={isHomePage ? false : undefined}
                        onClick={() => setDrawerOpen(false)}
                        className="truncate rounded-[4px] bg-[#F7F1E6] px-3 py-2 text-xs font-medium text-[#2A1D17] transition-colors hover:bg-[#EFE3D2]"
                      >
                        {category.name}
                      </Link>
                    ))}
                    <Link
                      href="/categories"
                      prefetch={isHomePage ? false : undefined}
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
                  prefetch={isHomePage ? false : undefined}
                  onClick={() => setDrawerOpen(false)}
                  className="block py-1.5 hover:text-[#2A1D17]"
                >
                  Track Order
                </Link>
                <Link
                  href="/contact"
                  prefetch={isHomePage ? false : undefined}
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

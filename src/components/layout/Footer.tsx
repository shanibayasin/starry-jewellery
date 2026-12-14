'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Minus,
  Plus,
  Send,
  X,
  Youtube,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import type { MenuData } from '@/types/menu';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterLinkGroupProps {
  id: string;
  title: string;
  links: FooterLink[];
  expanded: boolean;
  onToggle: () => void;
}

function FooterLinkGroup({
  id,
  title,
  links,
  expanded,
  onToggle,
}: FooterLinkGroupProps) {
  return (
    <section className="border-b border-[#D8D0BE] lg:border-0">
      <h2 className="hidden font-sans text-[15px] font-semibold text-[#29251F] lg:mb-5 lg:block">
        {title}
      </h2>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={`footer-links-${id}`}
        onClick={onToggle}
        className="flex min-h-[58px] w-full items-center justify-between text-left font-sans text-[16px] font-semibold text-[#29251F] lg:hidden"
      >
        <span>{title}</span>
        {expanded ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
      </button>
      <ul
        id={`footer-links-${id}`}
        className={`${expanded ? 'block' : 'hidden'} space-y-3 pb-5 text-[14px] text-[#625D55] lg:block lg:space-y-4 lg:pb-0`}
      >
        {links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <Link href={link.href} className="transition-colors hover:text-[#8A5E19]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  const { notify } = useStore();
  const { homepageConfig, settings } = useStorefrontCms();
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [waMessage, setWaMessage] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const [cityLinksOpen, setCityLinksOpen] = useState(false);
  const [menuData, setMenuData] = useState<MenuData | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void fetch('/api/menu', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Menu request failed with HTTP ${response.status}.`);
        return (await response.json()) as MenuData;
      })
      .then((data) => {
        if (!controller.signal.aborted) setMenuData(data);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error('Failed to load managed footer links.', error);
        }
      });
    return () => controller.abort();
  }, []);

  const conciergePhone = settings.general.phoneNumber || '+92 300 842 9104';
  const footerGroups: Array<{ id: string; title: string; links: FooterLink[] }> = [
    {
      id: 'shop',
      title: 'Shop jewellery',
      links: [
        { label: 'New arrivals', href: '/shop?filter=new' },
        { label: 'Best sellers', href: '/shop?sort=popular' },
        { label: 'Necklace sets', href: '/category/jewellery-sets' },
        { label: 'Earrings', href: '/category/earrings' },
        { label: 'Bridal jewellery', href: '/collections/bridal' },
        { label: 'Shop all jewellery', href: '/shop' },
      ],
    },
    {
      id: 'customer-care',
      title: 'Customer care',
      links: [
        { label: 'Track your order', href: '/account' },
        { label: 'How to order', href: '/shop' },
        { label: 'Shipping rates', href: '/contact' },
        { label: 'FAQs', href: '/contact' },
        { label: 'Store locations & contact', href: '/contact' },
        { label: 'International shopping', href: '/contact' },
      ],
    },
    {
      id: 'about',
      title: 'About starry',
      links: [
        { label: 'Our story', href: '/about' },
        { label: 'Our founder', href: '/about' },
        { label: 'Customer reviews', href: '/about' },
        { label: 'Journal', href: '/blog' },
        { label: 'Our responsibility', href: '/about' },
      ],
    },
  ];
  const displayedFooterGroups = menuData
    ? menuData.settings.isEnabled && menuData.settings.showFooterLinks
      ? [...new Set(menuData.footerLinks.map((link) => link.groupLabel).filter(Boolean))]
          .sort((left, right) => {
            const preferred = ['Shop jewellery', 'Customer care', 'About starry'];
            const leftIndex = preferred.indexOf(left);
            const rightIndex = preferred.indexOf(right);
            return (leftIndex < 0 ? preferred.length : leftIndex) -
              (rightIndex < 0 ? preferred.length : rightIndex) || left.localeCompare(right);
          })
          .map((group) => ({
            id: group.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            title: group,
            links: menuData.footerLinks
              .filter((link) => link.groupLabel === group)
              .map(({ label, href }) => ({ label, href })),
          }))
      : []
    : footerGroups;

  const shippingZones = settings.shipping.zones.filter((zone) => zone.enabled);
  const socialLinks = [
    {
      label: 'Instagram',
      className: 'rounded-xl bg-gradient-to-br from-[#F9CE34] via-[#EE2A7B] to-[#6228D7] text-white',
      onClick: () =>
        notify(`Follow us on Instagram (${settings.store.instagram}) for daily drops.`),
      icon: <Instagram className="h-5 w-5" />,
    },
    {
      label: 'Facebook',
      className: 'rounded-lg bg-[#0866FF] text-white',
      onClick: () => notify(`Visit us on Facebook (${settings.store.facebook}).`),
      icon: <Facebook className="h-5 w-5 fill-current" />,
    },
    {
      label: 'X',
      className: 'rounded-lg bg-[#111111] text-white',
      onClick: () => notify('X profile is not configured yet.'),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      className: 'rounded-full bg-[#FF0000] text-white',
      onClick: () => notify(`Subscribe on YouTube (${settings.store.youtube}).`),
      icon: <Youtube className="h-5 w-5" />,
    },
    {
      label: 'Pinterest',
      className: 'rounded-full bg-[#BD081C] text-white',
      onClick: () => notify('Pinterest profile is not configured yet.'),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
        </svg>
      ),
    },
    {
      label: 'TikTok',
      className: 'rounded-lg bg-[#111111] text-white',
      onClick: () => notify(`Watch styling reels on TikTok (${settings.store.tiktok}).`),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      ),
    },
    {
      label: 'Snapchat',
      className: 'rounded-lg bg-[#FFFC00] text-[#111111]',
      onClick: () => notify('Snapchat profile is not configured yet.'),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      className: 'rounded-lg bg-[#0A66C2] text-white',
      onClick: () => notify('LinkedIn profile is not configured yet.'),
      icon: <Linkedin className="h-5 w-5 fill-current" />,
    },
  ];

  const toggleFooterGroup = (groupId: string) => {
    setExpandedGroups((current) =>
      current.includes(groupId)
        ? current.filter((id) => id !== groupId)
        : [...current, groupId]
    );
  };

  const handleWaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waMessage.trim()) return;
    notify(`Message sent to starry Concierge (${conciergePhone}). We will reply shortly.`);
    setWaMessage('');
    setWhatsappOpen(false);
  };

  return (
    <footer className="border-t border-[#E8DFC9] bg-[#FDF7E8] text-[#29251F]">
      <div className="mx-auto max-w-[1380px] px-4 pb-20 pt-9 sm:px-6 lg:px-8 lg:pb-6 lg:pt-12">
        <div className="grid grid-cols-1 gap-x-8 lg:grid-cols-[1.2fr_repeat(3,minmax(0,1fr))] lg:gap-x-10">
          <div className="flex flex-col items-center border-b border-[#D8D0BE] pb-8 text-center lg:items-start lg:border-0 lg:pb-0 lg:text-left">
            <Link href="/" aria-label="starry jewellery home">
              <Image
                src="/footerlogo.png"
                alt="starry jewellery"
                width={1672}
                height={941}
                className="h-auto w-[205px] object-contain sm:w-[225px]"
              />
            </Link>
            <p className="mt-4 max-w-[22rem] text-[15px] leading-relaxed text-[#6D675D]">
              {homepageConfig.footerTagline ||
                'Find your everyday favourites. Make every occasion yours.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {socialLinks.map((social) => (
                <button
                  key={social.label}
                  type="button"
                  onClick={social.onClick}
                  aria-label={social.label}
                  className={`flex h-8 w-8 items-center justify-center transition-transform hover:-translate-y-0.5 lg:h-7 lg:w-7 ${social.className}`}
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {displayedFooterGroups.map((group) => (
            <FooterLinkGroup
              key={group.id}
              {...group}
              expanded={expandedGroups.includes(group.id)}
              onToggle={() => toggleFooterGroup(group.id)}
            />
          ))}
        </div>

        <section className="mt-6 border-y border-[#D8D0BE]">
          <button
            type="button"
            aria-expanded={cityLinksOpen}
            aria-controls="footer-city-links"
            onClick={() => setCityLinksOpen((open) => !open)}
            className="flex min-h-[58px] w-full items-center justify-between text-left font-sans text-[16px] font-semibold text-[#29251F]"
          >
            <span>Shop jewellery by city</span>
            {cityLinksOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          </button>
          <div
            id="footer-city-links"
            className={`${cityLinksOpen ? 'block' : 'hidden'} pb-5 text-sm text-[#625D55]`}
          >
            <p className="mb-3">Delivery is available across these regions:</p>
            <div className="flex flex-wrap gap-2">
              {shippingZones.map((zone) => (
                <span
                  key={zone.name}
                  className="rounded-full border border-[#D8D0BE] px-3 py-1.5"
                >
                  {zone.name}
                </span>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-4 inline-block font-medium text-[#51493E] underline underline-offset-4 hover:text-[#8A5E19]"
            >
              Contact us about your area
            </Link>
          </div>
        </section>

        <section className="flex flex-col gap-5 border-b border-[#D8D0BE] py-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-sans text-[16px] font-semibold text-[#29251F]">
              Customer information
            </h2>
            <p className="mt-1 text-[14px] text-[#777166]">
              Clear policies, secure shopping and support.
            </p>
          </div>
          <nav
            aria-label="Customer information"
            className="flex flex-wrap gap-x-5 gap-y-3 text-[14px] text-[#625D55]"
          >
            <Link href="/account" className="hover:text-[#8A5E19]">
              Track your order
            </Link>
            <Link href="/contact" className="hover:text-[#8A5E19]">
              Shipping &amp; returns
            </Link>
            <Link href="/contact" className="hover:text-[#8A5E19]">
              Contact support
            </Link>
            <Link href="/about" className="hover:text-[#8A5E19]">
              About starry
            </Link>
          </nav>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-5 text-[13px] text-[#777166]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              © {new Date().getFullYear()} {settings.general.storeName || 'starry'}.{' '}
              {homepageConfig.footerCopyrightText || 'All Rights Reserved.'}
            </p>
            {homepageConfig.footerOriginNote && (
              <span className="hidden lg:inline">{homepageConfig.footerOriginNote}</span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
            {settings.payment.cardGatewayEnabled && (
              <>
                <span className="rounded bg-[#1A1F71] px-2.5 py-1.5 text-[12px] font-extrabold italic tracking-tight text-white">
                  VISA
                </span>
                <span
                  aria-label="Mastercard"
                  className="inline-flex items-center gap-0.5 rounded bg-white px-2 py-2"
                >
                  <span className="h-4 w-4 rounded-full bg-[#EB001B]" />
                  <span className="-ml-2 h-4 w-4 rounded-full bg-[#F79E1B]/90" />
                </span>
              </>
            )}
            {settings.payment.jazzCashEnabled && (
              <span className="rounded bg-[#2B170E] px-2.5 py-1.5 text-[11px] font-bold text-[#F2A900]">
                JazzCash
              </span>
            )}
            {settings.payment.easypaisaEnabled && (
              <span className="rounded bg-[#2B170E] px-2.5 py-1.5 text-[11px] font-bold text-[#4ADE80]">
                easypaisa
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {whatsappOpen && (
          <div className="w-72 overflow-hidden rounded-xl border border-[#E5CEB8] bg-[#FFF8F1] text-[#3B2117] shadow-2xl">
            <div className="flex items-center justify-between bg-[#462214] px-4 py-3 text-[#FFF8F1]">
              <div>
                <p className="text-xs font-semibold">starry Pakistan Concierge</p>
                <p className="text-[11px] text-[#D8B878]">WhatsApp: {conciergePhone}</p>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="cursor-pointer p-1 text-[#F1DFD0] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleWaSubmit} className="space-y-2.5 p-3.5">
              <p className="text-[11px] text-[#7A5B4C]">
                Need sizing help, bridal styling advice, or order updates? Send a quick message:
              </p>
              <textarea
                rows={2}
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                placeholder="Hi starry, I'd like to ask about..."
                className="w-full rounded-lg border border-[#E2CDB8] bg-white p-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#25D366] text-xs font-semibold text-white transition-colors hover:bg-[#1EB956]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Concierge Message</span>
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWhatsappOpen((open) => !open)}
          aria-label="Chat with starry on WhatsApp"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_20px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-[#1EB956]"
        >
          <MessageCircle className="h-6 w-6 fill-current" />
        </button>
      </div>
    </footer>
  );
}

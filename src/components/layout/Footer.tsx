'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Send, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';

export function Footer() {
  const { notify } = useStore();
  const { homepageConfig, settings } = useStorefrontCms();
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [waMessage, setWaMessage] = useState('');

  const conciergePhone = settings.general.phoneNumber || '+92 300 842 9104';

  const handleWaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waMessage.trim()) return;
    notify(`Message sent to starry Concierge (${conciergePhone}). We will reply shortly.`);
    setWaMessage('');
    setWhatsappOpen(false);
  };

  return (
    <footer className="bg-[#462214] text-[#FFF8F1] border-t border-[#3B2117]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Column 1: Brand Emblem & Tagline */}
          <div className="lg:col-span-3 flex flex-col items-start lg:pr-6 lg:border-r lg:border-[#FFF8F1]/12 space-y-2">
            <Link href="/" aria-label="starry Women’s Jewelry">
              <Image
                src="/logo.png"
                alt="starry"
                width={1672}
                height={941}
                className="h-auto w-[190px] max-w-full object-contain sm:w-[220px]"
              />
            </Link>
            <span className="text-[11px] font-normal tracking-wide text-[#F1DFD0]/85">
              Shine Brighter. Always.
            </span>
            {homepageConfig.footerTagline && (
              <p className="text-[11px] text-[#F1DFD0]/75 leading-relaxed">
                {homepageConfig.footerTagline}
              </p>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#FFF8F1]">Quick Links</h3>
            <ul className="space-y-2 text-xs text-[#F1DFD0]/85">
              <li>
                <Link href="/" className="hover:text-[#D8B878] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#D8B878] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D8B878] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D8B878] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#FFF8F1]">Customer Care</h3>
            <ul className="space-y-2 text-xs text-[#F1DFD0]/85">
              <li>
                <Link href="/about" className="hover:text-[#D8B878] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/order-confirmation" className="hover:text-[#D8B878] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D8B878] transition-colors">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D8B878] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#FFF8F1]">Connect With Us</h3>
            <div className="flex items-center gap-3 text-[#FFF8F1]">
              <button
                type="button"
                onClick={() =>
                  notify(`Follow us on Instagram (${settings.store.instagram}) for daily drops.`)
                }
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => notify(`Visit us on Facebook (${settings.store.facebook}).`)}
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => notify(`Watch styling reels on TikTok (${settings.store.tiktok}).`)}
                aria-label="TikTok"
                className="w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => notify('Subscribe to our lookbooks on YouTube.')}
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Column 5: We Accept (Pakistan Payment Methods) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#FFF8F1]">We Accept</h3>
            <div className="flex flex-wrap items-center gap-2">
              {settings.payment.cardGatewayEnabled && (
                <>
                  <span className="px-2.5 py-1 rounded bg-[#FFFFFF] text-[#1A1F71] text-[11px] font-extrabold tracking-tight shadow-xs">
                    VISA
                  </span>
                  <span className="px-2 py-1 rounded bg-[#FFFFFF] inline-flex items-center gap-0.5 shadow-xs" aria-label="Mastercard">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 opacity-90" />
                  </span>
                </>
              )}
              {settings.payment.jazzCashEnabled && (
                <span className="px-2.5 py-1 rounded bg-[#2B170E] border border-[#D8B878]/35 text-[#F2A900] text-[11px] font-bold">
                  JazzCash
                </span>
              )}
              {settings.payment.easypaisaEnabled && (
                <span className="px-2.5 py-1 rounded bg-[#2B170E] border border-[#2EB85C]/40 text-[#4ADE80] text-[11px] font-bold">
                  easypaisa
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#F1DFD0]/70">
              {settings.payment.codEnabled
                ? 'Cash on Delivery Available Across Pakistan'
                : 'Nationwide Insured Delivery Across Pakistan'}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 pt-5 border-t border-[#FFF8F1]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#F1DFD0]/75">
          <p>
            © {new Date().getFullYear()} starry. {homepageConfig.footerCopyrightText || 'All Rights Reserved.'}
          </p>
          <div className="flex items-center gap-4">
            <p>{homepageConfig.footerOriginNote || 'Made with ♥ in Pakistan'}</p>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Concierge Button + Interactive Drawer */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {whatsappOpen && (
          <div className="w-72 bg-[#FFF8F1] text-[#3B2117] border border-[#E5CEB8] rounded-xl shadow-2xl overflow-hidden">
            <div className="bg-[#462214] text-[#FFF8F1] px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">starry Pakistan Concierge</p>
                <p className="text-[11px] text-[#D8B878]">WhatsApp: {conciergePhone}</p>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="p-1 text-[#F1DFD0] hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleWaSubmit} className="p-3.5 space-y-2.5">
              <p className="text-[11px] text-[#7A5B4C]">
                Need sizing help, bridal styling advice, or order updates? Send a quick message:
              </p>
              <textarea
                rows={2}
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                placeholder="Hi starry, I'd like to ask about..."
                className="w-full p-2 text-xs bg-[#FFFFFF] border border-[#E2CDB8] rounded-lg text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full h-8 rounded-lg bg-[#25D366] hover:bg-[#1EB956] text-[#FFFFFF] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Concierge Message</span>
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWhatsappOpen((v) => !v)}
          aria-label="Chat with starry on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-[#FFFFFF] shadow-[0_8px_20px_-4px_rgba(37,211,102,0.55)] flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </button>
      </div>
    </footer>
  );
}

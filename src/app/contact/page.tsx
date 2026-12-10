'use client';

import React, { useMemo, useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';

export default function ContactPage() {
  const { contentPages, settings } = useStorefrontCms();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lahore');
  const [subject, setSubject] = useState('Bridal Consultation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const contactPage = useMemo(
    () => contentPages.find((p) => p.slug === 'contact-us' || p.id === 'pg-2'),
    [contentPages]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#F1DFD0]/65 border-b border-[#EAD8C6] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A2E1B]">
            Client Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3B2117]">
            {contactPage?.status === 'Published'
              ? contactPage.title
              : `Contact ${settings.general.storeName}`}
          </h1>
          <p className="text-sm sm:text-base text-[#7A5B4C] max-w-2xl">
            {contactPage?.status === 'Published' && contactPage.body
              ? contactPage.body
              : 'Reach our specialists for bridal appointments, gift curation, or Cash on Delivery assistance anywhere in Pakistan.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-6 sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                Pakistan Boutiques
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5A2E1B] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#3B2117]">Lahore Flagship Boutique</p>
                    <p className="text-[#7A5B4C]">{settings.general.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5A2E1B] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#3B2117]">Karachi Clifton Studio</p>
                    <p className="text-[#7A5B4C]">Plot 18, Block 4, Clifton, Karachi</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5A2E1B] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#3B2117]">Islamabad Lounge</p>
                    <p className="text-[#7A5B4C]">Suite 6, Jinnah Super Market, F-7 Markaz</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAD8C6] space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#5A2E1B] shrink-0" />
                    <span className="text-[#3B2117] tabular-nums">{settings.general.phoneNumber}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#5A2E1B] shrink-0" />
                    <span className="text-[#3B2117]">{settings.general.contactEmail}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#5A2E1B] shrink-0" />
                    <span className="text-[#7A5B4C]">Monday – Saturday, 11:30 AM – 9:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117] mb-2">
              Send an Inquiry
            </h2>
            <p className="text-xs text-[#7A5B4C] mb-6">
              Our client concierge responds within one business day for boutique bookings and order updates.
            </p>

            {submitted ? (
              <div className="p-6 bg-[#F1DFD0]/70 border border-[#D8B878]/50 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-[#3B2117] font-semibold text-sm">
                  <Check className="w-4 h-4 text-[#5A2E1B]" />
                  Inquiry Received
                </div>
                <p className="text-sm text-[#7A5B4C]">
                  Thank you for contacting {settings.general.storeName}. A specialist will follow up
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-xs font-semibold bg-[#5A2E1B] text-[#FFF8F1] rounded-full cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold text-[#171411]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-semibold text-[#171411]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-city" className="text-xs font-semibold text-[#171411]">
                      Preferred Salon / City
                    </label>
                    <select
                      id="contact-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
                    >
                      <option value="Lahore">Lahore Flagship</option>
                      <option value="Karachi">Karachi Salon</option>
                      <option value="Islamabad">Islamabad Lounge</option>
                      <option value="Online">Nationwide Online Support</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-semibold text-[#171411]">
                      Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
                    >
                      <option value="Bridal Consultation">Bridal Consultation</option>
                      <option value="Custom Engraving">Custom Engraving &amp; Sizing</option>
                      <option value="Order Assistance">Order &amp; Delivery Assistance</option>
                      <option value="Corporate Gifting">Corporate &amp; Festive Gifting</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-semibold text-[#171411]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred pieces, ring size, or appointment date..."
                    className="w-full p-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="h-11 px-7 bg-[#171411] text-[#FFFFFF] hover:bg-[#D97706] text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

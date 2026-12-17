'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { INITIAL_ADMIN_SETTINGS } from '@/data/adminMockData';

export default function ContactPage() {
  const { settings } = useStorefrontCms();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Order or delivery question');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [mailNotice, setMailNotice] = useState('');
  const configuredEmail =
    settings.general.contactEmail.trim() !== INITIAL_ADMIN_SETTINGS.general.contactEmail
      ? settings.general.contactEmail.trim()
      : '';
  const configuredPhone =
    settings.general.phoneNumber.trim() !== INITIAL_ADMIN_SETTINGS.general.phoneNumber
      ? settings.general.phoneNumber.trim()
      : '';
  const configuredAddress =
    settings.general.address.trim() !== INITIAL_ADMIN_SETTINGS.general.address
      ? settings.general.address.trim()
      : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!configuredEmail) {
      setFormError('A verified support email has not been configured, so this message cannot be sent yet.');
      return;
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${subject}`,
      '',
      message,
    ].join('\n');
    window.location.href = `mailto:${encodeURIComponent(configuredEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormError('');
    setMailNotice('Your email app should open with this message. Confirm sending in that app to contact the team.');
  };

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#F1DFD0]/65 border-b border-[#EAD8C6] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A2E1B]">
            Customer Support
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3B2117]">
            Contact {settings.general.storeName}
          </h1>
          <p className="text-sm sm:text-base text-[#7A5B4C] max-w-2xl">
            Send a question about a product or order. Include your order number when it is relevant.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-6 sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">Contact Details</h2>

              <div className="space-y-5 text-sm">
                {configuredAddress && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#5A2E1B] shrink-0 mt-1" />
                    <p className="text-[#7A5B4C]">{configuredAddress}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-[#EAD8C6] space-y-3">
                  {configuredPhone && (
                    <a href={`tel:${configuredPhone}`} className="flex items-center gap-3 text-[#3B2117]">
                      <Phone className="w-4 h-4 text-[#5A2E1B] shrink-0" />
                      <span className="tabular-nums">{configuredPhone}</span>
                    </a>
                  )}
                  {configuredEmail && (
                    <a href={`mailto:${configuredEmail}`} className="flex items-center gap-3 text-[#3B2117]">
                      <Mail className="w-4 h-4 text-[#5A2E1B] shrink-0" />
                      <span>{configuredEmail}</span>
                    </a>
                  )}
                  {!configuredEmail && (
                    <p className="text-[#7A5B4C]">
                      Support contact details are awaiting store configuration.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117] mb-2">
              Send an Inquiry
            </h2>
            <p className="text-xs text-[#7A5B4C] mb-6">
              Submitting opens your email app so you can review and send the message.
            </p>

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
                    <label htmlFor="contact-subject" className="text-xs font-semibold text-[#171411]">
                      Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
                    >
                      <option value="Order or delivery question">Order or delivery question</option>
                      <option value="Product question">Product question</option>
                      <option value="Bridal collection question">Bridal collection question</option>
                      <option value="Other">Other</option>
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
                    placeholder="Write your question here. Include your order number if relevant."
                    className="w-full p-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}
                {mailNotice && <p role="status" className="text-sm text-[#5A2E1B]">{mailNotice}</p>}

                <button
                  type="submit"
                  className="h-11 px-7 bg-[#171411] text-[#FFFFFF] hover:bg-[#D97706] text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  Send Message
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

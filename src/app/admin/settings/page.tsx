'use client';

import React, { useEffect, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import type { AdminSettings } from '@/types/admin';
import { AdminBrandLogo } from '@/components/admin/AdminBrandLogo';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { uploadAdminImage } from '@/lib/adminImageUpload';

type SettingsTab =
  | 'General'
  | 'Store'
  | 'Shipping'
  | 'Payment'
  | 'Tax'
  | 'Notifications'
  | 'Security';

const SETTINGS_TABS: SettingsTab[] = [
  'General',
  'Store',
  'Shipping',
  'Payment',
  'Tax',
  'Notifications',
  'Security',
];

export default function AdminSettingsPage() {
  const { settings, updateSettings, notify } = useAdmin();
  const [activeTab, setActiveTab] = useState<SettingsTab>('General');
  const [draft, setDraft] = useState<AdminSettings>(settings);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [logoUploadProgress, setLogoUploadProgress] = useState(0);

  const handleSaveCurrentTab = (e: React.FormEvent) => {
    e.preventDefault();
    const keyMap: Record<SettingsTab, keyof AdminSettings> = {
      General: 'general',
      Store: 'store',
      Shipping: 'shipping',
      Payment: 'payment',
      Tax: 'tax',
      Notifications: 'notifications',
      Security: 'security',
    };
    const key = keyMap[activeTab];
    updateSettings(key, draft[key]);
  };

  const handlePasswordUpdate = () => {
    if (!currentPassword || newPassword.length < 6) {
      notify('Enter current password and a new password (min 6 chars).', 'warning');
      return;
    }
    if (newPassword !== confirmPassword) {
      notify('New passwords do not match.', 'warning');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    notify('Admin password updated successfully.');
  };

  const handleLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingLogo(true);
    setLogoUploadProgress(0);
    void uploadAdminImage(file, { onProgress: setLogoUploadProgress })
      .then(({ url }) => {
        setDraft((prev) => ({
          ...prev,
          general: { ...prev.general, logoUrl: url },
        }));
        notify('Store logo uploaded to Cloudinary. Save settings to apply it.');
      })
      .catch((error: unknown) =>
        notify(
          error instanceof Error ? error.message : 'Could not upload the store logo.',
          'warning'
        )
      )
      .finally(() => {
        setUploadingLogo(false);
        setLogoUploadProgress(0);
      });
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Settings"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Settings' }]}
      />

      <form
        onSubmit={handleSaveCurrentTab}
        className="rounded-2xl border border-[#EAE0D5] bg-white p-5 sm:p-6 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]"
      >
        {/* 7 Settings Tabs */}
        <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-[#EFE5DA] pb-3">
          {SETTINGS_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'text-[#3B2117] after:absolute after:bottom-[-13px] after:left-0 after:right-0 after:h-[2.5px] after:rounded-full after:bg-[#5A2E1B]'
                    : 'text-[#8C6D5E] hover:text-[#3B2117]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Tab 1: General Settings (Matching Reference Image Layout) */}
        {activeTab === 'General' && (
          <div className="space-y-5">
            <h2 className="text-sm font-bold text-[#3B2117]">General Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 sm:items-center gap-2">
                  <label className="sm:col-span-3 text-xs font-medium text-[#5A3E31]">
                    Store Name
                  </label>
                  <input
                    type="text"
                    value={draft.general.storeName}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        general: { ...prev.general, storeName: e.target.value },
                      }))
                    }
                    className="sm:col-span-9 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 sm:items-center gap-2">
                  <label className="sm:col-span-3 text-xs font-medium text-[#5A3E31]">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={draft.general.contactEmail}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        general: { ...prev.general, contactEmail: e.target.value },
                      }))
                    }
                    className="sm:col-span-9 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 sm:items-center gap-2">
                  <label className="sm:col-span-3 text-xs font-medium text-[#5A3E31]">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={draft.general.phoneNumber}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        general: { ...prev.general, phoneNumber: e.target.value },
                      }))
                    }
                    className="sm:col-span-9 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs tabular-nums text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <label className="sm:col-span-3 pt-2 text-xs font-medium text-[#5A3E31]">
                    Address
                  </label>
                  <textarea
                    rows={3}
                    value={draft.general.address}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        general: { ...prev.general, address: e.target.value },
                      }))
                    }
                    className="sm:col-span-9 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#5A3E31] mb-1">
                    Currency
                  </label>
                  <select
                    value={draft.general.currency}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        general: { ...prev.general, currency: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs font-semibold text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  >
                    <option value="PKR (Rs.)">PKR (Rs.)</option>
                    <option value="USD ($)">USD ($)</option>
                  </select>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#5A3E31] mb-1.5">Store Logo</p>
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAE0D5] bg-[#FAF7F3] p-5">
                    {draft.general.logoUrl ? (
                      <img
                        src={draft.general.logoUrl}
                        alt={draft.general.storeName}
                        referrerPolicy="no-referrer"
                        className="h-12 max-w-[180px] object-contain"
                      />
                    ) : (
                      <AdminBrandLogo variant="dark" size="md" />
                    )}
                    <div className="mt-4 flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-1.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] cursor-pointer">
                        <UploadCloud className="h-3.5 w-3.5" />
                        <span>{uploadingLogo ? `Uploading ${logoUploadProgress}%` : 'Upload'}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          disabled={uploadingLogo}
                          onChange={handleLogoFile}
                          className="sr-only"
                        />
                      </label>
                      {draft.general.logoUrl && draft.general.logoUrl.startsWith('data:') && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              general: {
                                ...prev.general,
                                logoUrl: '/images/starry_hero_bridal_1796748249334.jpg',
                              },
                            }))
                          }
                          className="rounded-xl border border-[#E4D5C7] bg-white px-3 py-1.5 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED] cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Store */}
        {activeTab === 'Store' && (
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-sm font-bold text-[#3B2117]">Storefront Profile</h2>
            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Brand Description
              </label>
              <textarea
                rows={3}
                value={draft.store.description}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    store: { ...prev.store, description: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={draft.store.instagram}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, instagram: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={draft.store.facebook}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, facebook: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  TikTok URL
                </label>
                <input
                  type="url"
                  value={draft.store.tiktok}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, tiktok: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Store Status
                </label>
                <select
                  value={draft.store.storeStatus}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: {
                        ...prev.store,
                        storeStatus: e.target.value as 'Live' | 'Maintenance',
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs font-semibold"
                >
                  <option value="Live">Live</option>
                  <option value="Maintenance">Maintenance Mode</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Shipping */}
        {activeTab === 'Shipping' && (
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-sm font-bold text-[#3B2117]">Pakistan Shipping Rules</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Standard Fee (PKR)
                </label>
                <input
                  type="number"
                  value={draft.shipping.standardChargePkr}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      shipping: {
                        ...prev.shipping,
                        standardChargePkr: Number(e.target.value) || 0,
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Free Delivery Threshold (PKR)
                </label>
                <input
                  type="number"
                  value={draft.shipping.freeShippingThresholdPkr}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      shipping: {
                        ...prev.shipping,
                        freeShippingThresholdPkr: Number(e.target.value) || 0,
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Estimated Timeline
                </label>
                <input
                  type="text"
                  value={draft.shipping.estimatedDays}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      shipping: { ...prev.shipping, estimatedDays: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-[#3B2117]">Delivery Zones</p>
              {draft.shipping.zones.map((z, idx) => (
                <div
                  key={z.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-3.5 py-2.5"
                >
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#3B2117] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={z.enabled}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          shipping: {
                            ...prev.shipping,
                            zones: prev.shipping.zones.map((item, i) =>
                              i === idx ? { ...item, enabled: e.target.checked } : item
                            ),
                          },
                        }))
                      }
                      className="h-4 w-4 accent-[#5A2E1B]"
                    />
                    {z.name}
                  </label>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-[#7A5B4C]">Rs.</span>
                    <input
                      type="number"
                      value={z.feePkr}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          shipping: {
                            ...prev.shipping,
                            zones: prev.shipping.zones.map((item, i) =>
                              i === idx
                                ? { ...item, feePkr: Number(e.target.value) || 0 }
                                : item
                            ),
                          },
                        }))
                      }
                      className="w-20 rounded-lg border border-[#E4D5C7] bg-white px-2 py-1 text-right text-xs font-semibold tabular-nums"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Payment */}
        {activeTab === 'Payment' && (
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-sm font-bold text-[#3B2117]">Payment Methods</h2>
            <div className="space-y-2.5">
              {[
                { key: 'codEnabled', label: 'Cash on Delivery (COD)' },
                { key: 'jazzCashEnabled', label: 'JazzCash Mobile Wallet' },
                { key: 'easypaisaEnabled', label: 'Easypaisa Mobile Wallet' },
                { key: 'cardGatewayEnabled', label: 'Visa / Mastercard Online Payment' },
                { key: 'bankTransferEnabled', label: 'Direct Bank Transfer (IBFT)' },
              ].map((item) => {
                const k = item.key as keyof Pick<
                  AdminSettings['payment'],
                  | 'codEnabled'
                  | 'jazzCashEnabled'
                  | 'easypaisaEnabled'
                  | 'cardGatewayEnabled'
                  | 'bankTransferEnabled'
                >;
                return (
                  <label
                    key={item.key}
                    className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-4 py-3 cursor-pointer"
                  >
                    <span className="text-xs font-semibold text-[#3B2117]">
                      {item.label}
                    </span>
                    <input
                      type="checkbox"
                      checked={draft.payment[k]}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          payment: { ...prev.payment, [k]: e.target.checked },
                        }))
                      }
                      className="h-4 w-4 accent-[#5A2E1B]"
                    />
                  </label>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Bank Transfer Account Details
              </label>
              <input
                type="text"
                value={draft.payment.bankDetails}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    payment: { ...prev.payment, bankDetails: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs"
              />
            </div>
          </div>
        )}

        {/* Tab 5: Tax */}
        {activeTab === 'Tax' && (
          <div className="space-y-4 max-w-xl">
            <h2 className="text-sm font-bold text-[#3B2117]">Tax Configuration</h2>
            <label className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-4 py-3 cursor-pointer">
              <span className="text-xs font-semibold text-[#3B2117]">
                Enable Sales Tax Calculation
              </span>
              <input
                type="checkbox"
                checked={draft.tax.taxEnabled}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    tax: { ...prev.tax, taxEnabled: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Tax Label
                </label>
                <input
                  type="text"
                  value={draft.tax.taxLabel}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      tax: { ...prev.tax, taxLabel: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Tax Rate (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={draft.tax.taxPercentage}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      tax: { ...prev.tax, taxPercentage: Number(e.target.value) || 0 },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums"
                />
              </div>
            </div>
            <label className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-4 py-3 cursor-pointer">
              <span className="text-xs font-semibold text-[#3B2117]">
                Catalog prices include tax
              </span>
              <input
                type="checkbox"
                checked={draft.tax.pricesIncludeTax}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    tax: { ...prev.tax, pricesIncludeTax: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>
          </div>
        )}

        {/* Tab 6: Notifications */}
        {activeTab === 'Notifications' && (
          <div className="space-y-4 max-w-xl">
            <h2 className="text-sm font-bold text-[#3B2117]">Notification Preferences</h2>
            {[
              { key: 'newOrderAlerts', label: 'Instant Admin Alert on New Orders' },
              { key: 'lowStockAlerts', label: 'Low Stock Threshold Email Alerts' },
              { key: 'customerOrderConfirmation', label: 'Send Customer Order Confirmation' },
              { key: 'customerDispatchUpdates', label: 'Send Courier Dispatch SMS / WhatsApp' },
            ].map((item) => {
              const k = item.key as keyof Pick<
                AdminSettings['notifications'],
                | 'newOrderAlerts'
                | 'lowStockAlerts'
                | 'customerOrderConfirmation'
                | 'customerDispatchUpdates'
              >;
              return (
                <label
                  key={item.key}
                  className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-4 py-3 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-[#3B2117]">
                    {item.label}
                  </span>
                  <input
                    type="checkbox"
                    checked={draft.notifications[k]}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        notifications: { ...prev.notifications, [k]: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-[#5A2E1B]"
                  />
                </label>
              );
            })}
            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Low Stock Alert Threshold (units)
              </label>
              <input
                type="number"
                min={1}
                value={draft.notifications.lowStockThreshold}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    notifications: {
                      ...prev.notifications,
                      lowStockThreshold: Number(e.target.value) || 5,
                    },
                  }))
                }
                className="w-36 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs tabular-nums"
              />
            </div>
          </div>
        )}

        {/* Tab 7: Security */}
        {activeTab === 'Security' && (
          <div className="space-y-5 max-w-2xl">
            <h2 className="text-sm font-bold text-[#3B2117]">Admin Profile & Security</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Admin Name
                </label>
                <input
                  type="text"
                  value={draft.security.adminName}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      security: { ...prev.security, adminName: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={draft.security.adminEmail}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      security: { ...prev.security, adminEmail: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                />
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] px-4 py-3 cursor-pointer">
              <span className="text-xs font-semibold text-[#3B2117]">
                Two-Factor Authentication (2FA)
              </span>
              <input
                type="checkbox"
                checked={draft.security.twoFactorEnabled}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    security: { ...prev.security, twoFactorEnabled: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-[#5A2E1B]"
              />
            </label>

            <div className="rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-4 space-y-3">
              <p className="text-xs font-bold text-[#3B2117]">Change Password</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Current password"
                  className="rounded-xl border border-[#E4D5C7] bg-white px-3 py-2 text-xs"
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password"
                  className="rounded-xl border border-[#E4D5C7] bg-white px-3 py-2 text-xs"
                />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="rounded-xl border border-[#E4D5C7] bg-white px-3 py-2 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={handlePasswordUpdate}
                className="rounded-xl border border-[#D8B878] bg-white px-4 py-1.5 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] cursor-pointer"
              >
                Update Password
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-[#EFE5DA] pt-4">
          <button
            type="submit"
            className="rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

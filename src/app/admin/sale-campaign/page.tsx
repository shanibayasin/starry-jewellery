'use client';

import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import type { SaleCampaign } from '@/types/saleCampaign';
import type { SaleCampaignInput } from '@/services/saleCampaignService';

interface CampaignForm {
  title: string;
  discountText: string;
  buttonText: string;
  buttonLink: string;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
}

interface ApiError {
  error?: string;
}

function toLocalDateTime(value: Date | string): string {
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 16);
}

function createEmptyForm(): CampaignForm {
  const startsAt = new Date();
  const endsAt = new Date(startsAt.getTime() + 7 * 24 * 60 * 60 * 1000);
  return {
    title: '',
    discountText: '',
    buttonText: 'Shop Now',
    buttonLink: '/sale',
    startsAt: toLocalDateTime(startsAt),
    endsAt: toLocalDateTime(endsAt),
    isActive: true,
  };
}

function toForm(campaign: SaleCampaign): CampaignForm {
  return {
    title: campaign.title,
    discountText: campaign.discountText,
    buttonText: campaign.buttonText,
    buttonLink: campaign.buttonLink,
    startsAt: toLocalDateTime(campaign.startsAt),
    endsAt: toLocalDateTime(campaign.endsAt),
    isActive: campaign.isActive,
  };
}

function formatUtc(value: string): string {
  return `${value.slice(0, 10)} ${value.slice(11, 16)} UTC`;
}

async function readError(response: Response, fallback: string): Promise<Error> {
  const result = (await response.json().catch(() => ({}))) as ApiError;
  return new Error(result.error || fallback);
}

export default function AdminSaleCampaignPage() {
  const [campaigns, setCampaigns] = useState<SaleCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);
  const [form, setForm] = useState<CampaignForm | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const loadCampaigns = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/api/admin/sale-campaign', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (!response.ok) throw await readError(response, 'Could not load sale campaigns.');
      const data = (await response.json()) as { campaigns: SaleCampaign[] };
      setCampaigns(data.campaigns);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load sale campaigns.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCampaigns();
  }, [loadCampaigns]);

  const startCreate = () => {
    setEditingId(null);
    setForm(createEmptyForm());
    setFeedback(null);
  };

  const startEdit = (campaign: SaleCampaign) => {
    setEditingId(campaign.id);
    setForm(toForm(campaign));
    setFeedback(null);
  };

  const saveCampaign = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setFeedback(null);
    try {
      const payload: SaleCampaignInput = {
        ...form,
        startsAt: new Date(form.startsAt).toISOString(),
        endsAt: new Date(form.endsAt).toISOString(),
      };
      const response = await fetch(
        editingId ? `/api/admin/sale-campaign/${encodeURIComponent(editingId)}` : '/api/admin/sale-campaign',
        {
          method: editingId ? 'PUT' : 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      if (!response.ok) throw await readError(response, 'Could not save sale campaign.');
      setForm(null);
      setEditingId(null);
      await loadCampaigns();
      setFeedback({ message: editingId ? 'Sale campaign updated.' : 'Sale campaign created.', isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not save sale campaign.',
        isError: true,
      });
    } finally {
      setSaving(false);
    }
  };

  const deleteCampaign = async (campaign: SaleCampaign) => {
    if (!window.confirm(`Delete "${campaign.title}"? This cannot be undone.`)) return;
    setPendingId(campaign.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/sale-campaign/${encodeURIComponent(campaign.id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      if (!response.ok) throw await readError(response, 'Could not delete sale campaign.');
      setCampaigns((current) => current.filter((item) => item.id !== campaign.id));
      setFeedback({ message: 'Sale campaign deleted.', isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not delete sale campaign.',
        isError: true,
      });
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Sale Campaigns"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Sale Campaigns' }]}
        actions={
          <>
            <button
              type="button"
              onClick={() => void loadCampaigns()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#5A3E31] hover:bg-[#FAF7F3] disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={startCreate}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-sm font-semibold text-[#FFF8F1] hover:bg-[#462214]"
            >
              <Plus className="h-4 w-4" />
              Add campaign
            </button>
          </>
        }
      />

      {feedback && (
        <p
          role={feedback.isError ? 'alert' : 'status'}
          className={`rounded-xl px-4 py-3 text-sm ${feedback.isError ? 'bg-[#FDE9E7] text-[#A83227]' : 'bg-[#E6F4EA] text-[#226A3E]'}`}
        >
          {feedback.message}
        </p>
      )}
      {loadError && (
        <p role="alert" className="rounded-xl bg-[#FDE9E7] px-4 py-3 text-sm text-[#A83227]">
          {loadError}
        </p>
      )}

      {form && (
        <form onSubmit={saveCampaign} className="space-y-4 rounded-2xl border border-[#EAE0D5] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[#3B2117]">
              {editingId ? 'Edit sale campaign' : 'Create sale campaign'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setForm(null);
                setEditingId(null);
              }}
              disabled={saving}
              className="text-sm font-medium text-[#7A5B4C] hover:text-[#3B2117]"
            >
              Cancel
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-[#3B2117]">
              Campaign title
              <input
                required
                maxLength={120}
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-semibold text-[#3B2117]">
              Discount text
              <input
                required
                maxLength={100}
                placeholder="Enter the campaign discount"
                value={form.discountText}
                onChange={(event) => setForm({ ...form, discountText: event.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-semibold text-[#3B2117]">
              Button text
              <input
                required
                maxLength={80}
                value={form.buttonText}
                onChange={(event) => setForm({ ...form, buttonText: event.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-semibold text-[#3B2117]">
              Button link
              <input
                required
                maxLength={2048}
                placeholder="/sale"
                value={form.buttonLink}
                onChange={(event) => setForm({ ...form, buttonLink: event.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-semibold text-[#3B2117]">
              Starts at
              <input
                required
                type="datetime-local"
                value={form.startsAt}
                onChange={(event) => setForm({ ...form, startsAt: event.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-semibold text-[#3B2117]">
              Ends at
              <input
                required
                type="datetime-local"
                value={form.endsAt}
                onChange={(event) => setForm({ ...form, endsAt: event.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal"
              />
            </label>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#3B2117]">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => setForm({ ...form, isActive: event.target.checked })}
              className="h-4 w-4 accent-[#5A2E1B]"
            />
            Campaign active
          </label>
          <div>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-sm font-semibold text-[#FFF8F1] hover:bg-[#462214] disabled:opacity-60"
            >
              {saving ? 'Saving…' : editingId ? 'Save campaign' : 'Create campaign'}
            </button>
          </div>
        </form>
      )}

      {loading && campaigns.length === 0 ? (
        <p className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-12 text-center text-sm text-[#7A5B4C]">
          Loading sale campaigns…
        </p>
      ) : campaigns.length === 0 ? (
        <p className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-12 text-center text-sm text-[#7A5B4C]">
          No sale campaigns yet.
        </p>
      ) : (
        <div className="space-y-3">
          {campaigns.map((campaign) => (
            <article
              key={campaign.id}
              className="flex flex-col gap-4 rounded-2xl border border-[#EAE0D5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-[#3B2117]">{campaign.title}</h2>
                  <span className="rounded-md bg-[#FAF4ED] px-2 py-1 text-[10px] font-semibold text-[#5A2E1B]">
                    {campaign.discountText}
                  </span>
                  <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${campaign.isActive ? 'bg-[#E6F4EA] text-[#226A3E]' : 'bg-[#EFE6DC] text-[#6E5346]'}`}>
                    {campaign.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#7A5B4C]">
                  {formatUtc(campaign.startsAt)} – {formatUtc(campaign.endsAt)}
                </p>
                <p className="mt-1 text-xs text-[#8C6D5E]">
                  {campaign.buttonText} → {campaign.buttonLink}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={pendingId !== null}
                  onClick={() => startEdit(campaign)}
                  aria-label={`Edit ${campaign.title}`}
                  className="rounded-lg border border-[#E4D5C7] p-2 text-[#3B2117] hover:bg-[#FAF7F3] disabled:opacity-40"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={pendingId !== null}
                  onClick={() => void deleteCampaign(campaign)}
                  aria-label={`Delete ${campaign.title}`}
                  className="rounded-lg border border-[#F0D8D4] p-2 text-[#A83227] hover:bg-[#FDE9E7] disabled:opacity-40"
                >
                  {pendingId === campaign.id ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

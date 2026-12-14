'use client';

import { useCallback, useEffect, useState } from 'react';
import { Plus, RefreshCw, Save } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { ShaadiSeasonCardForm } from '@/components/admin/ShaadiSeasonCardForm';
import { ShaadiSeasonCardList } from '@/components/admin/ShaadiSeasonCardList';
import type {
  ShaadiSeasonCard,
  ShaadiSeasonCardInput,
  ShaadiSeasonSectionData,
} from '@/types/shaadiSeason';

interface ApiError {
  error?: string;
}

async function readError(response: Response, fallback: string): Promise<Error> {
  const result = (await response.json().catch(() => ({}))) as ApiError;
  return new Error(result.error || fallback);
}

export default function AdminShaadiSeasonPage() {
  const [section, setSection] = useState<ShaadiSeasonSectionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [cardForm, setCardForm] = useState<ShaadiSeasonCard | null | undefined>(undefined);
  const [savingCard, setSavingCard] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const loadSection = useCallback(async (): Promise<boolean> => {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/api/admin/shaadi-season', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (!response.ok) throw await readError(response, 'Could not load Shaadi Season settings.');
      const data = (await response.json()) as ShaadiSeasonSectionData;
      setSection(data);
      return true;
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load Shaadi Season settings.');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSection();
  }, [loadSection]);

  const saveSettings = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!section) return;
    setSavingSettings(true);
    setFeedback(null);
    try {
      const response = await fetch('/api/admin/shaadi-season', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isEnabled: section.isEnabled,
          title: section.title.trim(),
          description: section.description.trim(),
        }),
      });
      if (!response.ok) throw await readError(response, 'Could not save section settings.');
      const result = (await response.json()) as {
        settings: Omit<ShaadiSeasonSectionData, 'cards'>;
      };
      setSection((current) => (current ? { ...current, ...result.settings } : current));
      setFeedback({ message: 'Shaadi Season settings saved.', isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not save section settings.',
        isError: true,
      });
    } finally {
      setSavingSettings(false);
    }
  };

  const saveCard = async (input: ShaadiSeasonCardInput) => {
    if (cardForm === undefined) throw new Error('Choose a card before saving.');
    setSavingCard(true);
    setFeedback(null);
    try {
      const editing = cardForm !== null;
      const response = await fetch(
        editing
          ? `/api/admin/shaadi-season/${encodeURIComponent(cardForm.id)}`
          : '/api/admin/shaadi-season',
        {
          method: editing ? 'PUT' : 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        }
      );
      if (!response.ok) throw await readError(response, 'Could not save wedding function.');
      setCardForm(undefined);
      const refreshed = await loadSection();
      setFeedback({
        message: refreshed
          ? editing
            ? 'Wedding function updated.'
            : 'Wedding function added.'
          : 'Saved successfully, but the updated card list could not be loaded.',
        isError: !refreshed,
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not save wedding function.',
        isError: true,
      });
      throw error;
    } finally {
      setSavingCard(false);
    }
  };

  const toggleCard = async (card: ShaadiSeasonCard, isActive: boolean) => {
    setPendingId(card.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/shaadi-season/${encodeURIComponent(card.id)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive }),
      });
      if (!response.ok) throw await readError(response, 'Could not update card status.');
      const refreshed = await loadSection();
      setFeedback({
        message: refreshed
          ? `"${card.title}" ${isActive ? 'enabled' : 'disabled'}.`
          : 'Card status saved, but the updated card list could not be loaded.',
        isError: !refreshed,
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not update card status.',
        isError: true,
      });
    } finally {
      setPendingId(null);
    }
  };

  const deleteCard = async (card: ShaadiSeasonCard) => {
    if (!window.confirm(`Delete "${card.title}"? This cannot be undone.`)) return;
    setPendingId(card.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/shaadi-season/${encodeURIComponent(card.id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      if (!response.ok) throw await readError(response, 'Could not delete wedding function.');
      const refreshed = await loadSection();
      setFeedback({
        message: refreshed
          ? `"${card.title}" deleted.`
          : 'Card deleted, but the updated card list could not be loaded.',
        isError: !refreshed,
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not delete wedding function.',
        isError: true,
      });
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Shaadi Season"
        breadcrumbs={[
          { label: 'Dashboard', href: '/admin' },
          { label: 'Shaadi Season' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => void loadSection()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#5A3E31] transition hover:bg-[#FAF7F3] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        }
      />

      {feedback && (
        <p
          role="status"
          className={`rounded-xl px-4 py-3 text-sm ${feedback.isError ? 'bg-[#FDE9E7] text-[#A83227]' : 'bg-[#E6F4EA] text-[#226A3E]'}`}
        >
          {feedback.message}
        </p>
      )}

      {loading && !section ? (
        <div className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-12 text-center text-sm text-[#7A5B4C]">
          Loading Shaadi Season settings…
        </div>
      ) : loadError && !section ? (
        <div className="rounded-2xl border border-[#F0D8D4] bg-white px-5 py-8 text-center">
          <p role="alert" className="text-sm text-[#A83227]">{loadError}</p>
          <button
            type="button"
            onClick={() => void loadSection()}
            className="mt-3 rounded-xl bg-[#5A2E1B] px-4 py-2 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </div>
      ) : section ? (
        <>
          {loadError && (
            <p role="alert" className="rounded-xl bg-[#FDE9E7] px-4 py-3 text-sm text-[#A83227]">
              {loadError}
            </p>
          )}
          <form
            onSubmit={saveSettings}
            className="space-y-4 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-[#3B2117]">Section settings</h2>
                <p className="mt-1 text-xs text-[#8C6D5E]">
                  Control the homepage section heading and visibility.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#5A3E31]">
                <input
                  type="checkbox"
                  checked={section.isEnabled}
                  onChange={(event) =>
                    setSection({ ...section, isEnabled: event.currentTarget.checked })
                  }
                  className="h-4 w-4 accent-[#5A2E1B]"
                />
                Section enabled
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-[#3B2117]">Heading</span>
              <input
                required
                maxLength={120}
                value={section.title}
                onChange={(event) => setSection({ ...section, title: event.target.value })}
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-[#3B2117]">Description</span>
              <textarea
                rows={3}
                maxLength={600}
                value={section.description}
                onChange={(event) => setSection({ ...section, description: event.target.value })}
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#462214] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {savingSettings ? 'Saving…' : 'Save section'}
            </button>
          </form>

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-[#3B2117]">Wedding function cards</h2>
                <p className="mt-1 text-xs text-[#8C6D5E]">
                  {section.cards.length} card{section.cards.length === 1 ? '' : 's'} · ordered by display order
                </p>
              </div>
              {cardForm === undefined && (
                <button
                  type="button"
                  onClick={() => setCardForm(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#462214]"
                >
                  <Plus className="h-4 w-4" />
                  Add function
                </button>
              )}
            </div>

            {cardForm !== undefined && (
              <ShaadiSeasonCardForm
                key={cardForm?.id ?? 'new'}
                card={cardForm}
                defaultSortOrder={section.cards.reduce(
                  (highest, card) => Math.max(highest, card.sortOrder),
                  -1
                ) + 1}
                busy={savingCard}
                onCancel={() => setCardForm(undefined)}
                onSave={saveCard}
              />
            )}

            {loading ? (
              <div className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-8 text-center text-sm text-[#7A5B4C]">
                Refreshing wedding function cards…
              </div>
            ) : (
              <ShaadiSeasonCardList
                cards={section.cards}
                pendingId={pendingId}
                onEdit={(card) => setCardForm(card)}
                onDelete={(card) => void deleteCard(card)}
                onToggle={(card, isActive) => void toggleCard(card, isActive)}
              />
            )}
          </section>
        </>
      ) : null}
    </div>
  );
}

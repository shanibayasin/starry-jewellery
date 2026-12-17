'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Copy, RefreshCw, Trash2, X } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { useAdmin } from '@/context/AdminContext';
import { DELETED_IMAGE_FALLBACK } from '@/lib/cloudinaryImage';

interface MediaReference {
  type: string;
  name: string;
  active: boolean;
}

interface MediaAsset {
  publicId: string;
  url: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  createdAt: string;
  folder: string;
  references: MediaReference[];
}

interface MediaPageResponse {
  assets: MediaAsset[];
  nextCursor: string | null;
  error?: string;
}

async function readError(response: Response, fallback: string): Promise<Error> {
  const result = (await response.json().catch(() => ({}))) as { error?: string };
  return new Error(result.error || fallback);
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AdminMediaPage() {
  const { homepageConfig, updateHomepageConfig } = useAdmin();
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [cursors, setCursors] = useState<(string | undefined)[]>([undefined]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'used' | 'orphaned'>('all');
  const [formatFilter, setFormatFilter] = useState<
    'all' | 'jpeg' | 'png' | 'webp' | 'avif' | 'other'
  >('all');
  const [search, setSearch] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);

  const cursor = cursors[cursors.length - 1];
  const loadAssets = useCallback(async (pageCursor?: string, searchQuery = '') => {
    setLoading(true);
    setFeedback(null);
    try {
      const query = new URLSearchParams();
      if (pageCursor) query.set('next_cursor', pageCursor);
      if (searchQuery) query.set('search', searchQuery);
      const response = await fetch(`/api/admin/media${query.size ? `?${query}` : ''}`, {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (!response.ok) throw await readError(response, 'Could not load uploaded images.');
      const result = (await response.json()) as MediaPageResponse;
      setAssets(result.assets);
      setNextCursor(result.nextCursor);
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not load uploaded images.',
        isError: true,
      });
      setAssets([]);
      setNextCursor(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const query = search.trim();
      setSubmittedSearch(query);
      setCursors([undefined]);
      void loadAssets(undefined, query);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [search, loadAssets]);

  useEffect(() => {
    if (cursors.length > 1) {
      void loadAssets(cursor, submittedSearch);
    }
  }, [cursor, cursors.length, loadAssets, submittedSearch]);

  const visibleAssets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return assets.filter((asset) => {
      const isUsed = asset.references.length > 0;
      const format = asset.format.toLowerCase();
      const matchesFormat =
        formatFilter === 'all' ||
        (formatFilter === 'jpeg' && ['jpg', 'jpeg'].includes(format)) ||
        (formatFilter === 'other' && !['jpg', 'jpeg', 'png', 'webp', 'avif'].includes(format)) ||
        format === formatFilter;
      if (filter === 'used' && !isUsed) return false;
      if (filter === 'orphaned' && isUsed) return false;
      if (!matchesFormat) return false;
      return (
        !query ||
        asset.publicId.toLowerCase().includes(query) ||
        asset.folder.toLowerCase().includes(query)
      );
    });
  }, [assets, filter, formatFilter, search]);
  const legacyBannerImages = homepageConfig.promoBanners.filter((banner) =>
    banner.image.startsWith('data:image/')
  );

  const deleteAsset = async (asset: MediaAsset) => {
    const referenceSummary = asset.references.length
      ? `\n\nThis image is used by:\n${asset.references
          .map((reference) => `• ${reference.type}: ${reference.name}${reference.active ? ' (active)' : ''}`)
          .join('\n')}\n\nRemove or replace those references in their admin sections before deleting this asset.`
      : '\n\nNo active database references were found.';

    if (!window.confirm(`Permanently delete this Cloudinary image?\n\n${asset.publicId}${referenceSummary}\n\nThis cannot be undone.`)) {
      return;
    }

    if (asset.references.length > 0) {
      setFeedback({
        message: 'Image was not deleted because it is still referenced. Remove or replace its use first.',
        isError: true,
      });
      return;
    }

    setPendingId(asset.publicId);
    setFeedback(null);
    try {
      const response = await fetch('/api/admin/media', {
        method: 'DELETE',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publicId: asset.publicId }),
      });
      if (!response.ok) throw await readError(response, 'Could not delete the image.');

      setAssets((current) => current.filter((item) => item.publicId !== asset.publicId));
      setFeedback({ message: 'Image deleted from Cloudinary and removed from the Admin list.', isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not delete the image.',
        isError: true,
      });
    } finally {
      setPendingId(null);
    }
  };

  const removeLegacyBannerImage = async (bannerId: string, title: string) => {
    if (!window.confirm(`Remove the embedded image from "${title}"?\n\nThis legacy image is stored in the browser snapshot, not Cloudinary.`)) {
      return;
    }
    try {
      await updateHomepageConfig({
        promoBanners: homepageConfig.promoBanners.map((banner) =>
          banner.id === bannerId ? { ...banner, image: DELETED_IMAGE_FALLBACK } : banner
        ),
      });
      setFeedback({ message: 'Legacy embedded banner image removed.', isError: false });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Could not remove the legacy banner image.',
        isError: true,
      });
    }
  };

  const copyImageUrl = async (asset: MediaAsset) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setFeedback({ message: 'Image URL copied to clipboard.', isError: false });
    } catch {
      setFeedback({ message: 'Could not copy the image URL from this browser.', isError: true });
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Media Library"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Media Library' }]}
        actions={
          <button
            type="button"
            onClick={() => void loadAssets(cursor, submittedSearch)}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#5A3E31] hover:bg-[#FAF7F3] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        }
      />

      <p className="rounded-xl border border-[#EAE0D5] bg-white px-4 py-3 text-sm text-[#7A5B4C]">
        Uploaded Cloudinary images across the account. Images currently used by products, categories,
        slides, collections, or banners are identified before deletion; their records are preserved.
      </p>

      {feedback && (
        <p
          role={feedback.isError ? 'alert' : 'status'}
          className={`rounded-xl px-4 py-3 text-sm ${feedback.isError ? 'bg-[#FDE9E7] text-[#A83227]' : 'bg-[#E6F4EA] text-[#226A3E]'}`}
        >
          {feedback.message}
        </p>
      )}

      <div className="flex flex-col gap-3 rounded-2xl border border-[#EAE0D5] bg-white p-4 sm:flex-row">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search Cloudinary public ID or folder prefix"
          aria-label="Search uploaded images"
          className="min-w-0 flex-1 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm text-[#3B2117]"
        />
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value as typeof filter)}
          aria-label="Filter images"
          className="rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2.5 text-sm text-[#3B2117]"
        >
          <option value="all">All images</option>
          <option value="used">Used images</option>
          <option value="orphaned">Orphaned images</option>
        </select>
        <select
          value={formatFilter}
          onChange={(event) =>
            setFormatFilter(event.target.value as typeof formatFilter)
          }
          aria-label="Filter by image type"
          className="rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2.5 text-sm text-[#3B2117]"
        >
          <option value="all">All image types</option>
          <option value="jpeg">JPEG</option>
          <option value="png">PNG</option>
          <option value="webp">WebP</option>
          <option value="avif">AVIF</option>
          <option value="other">Other formats</option>
        </select>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-12 text-center text-sm text-[#7A5B4C]">
          Loading uploaded images…
        </div>
      ) : visibleAssets.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE0D5] bg-white px-5 py-12 text-center text-sm text-[#7A5B4C]">
          {assets.length ? 'No images match this filter.' : 'No uploaded images found on this page.'}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleAssets.map((asset) => {
            const referenceCount = asset.references.length;
            return (
              <article
                key={asset.publicId}
                className="overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]"
              >
                <div className="relative aspect-[4/3] bg-[#F1DFD0]">
                  <button
                    type="button"
                    onClick={() => setPreviewAsset(asset)}
                    aria-label={`Preview ${asset.publicId}`}
                    className="h-full w-full cursor-zoom-in"
                  >
                    <img src={asset.url} alt={asset.publicId} className="h-full w-full object-contain" />
                  </button>
                  <span className={`absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${referenceCount ? 'bg-[#FFF2D8] text-[#805500]' : 'bg-[#E6F4EA] text-[#226A3E]'}`}>
                    {referenceCount ? `Used (${referenceCount})` : 'Orphaned'}
                  </span>
                </div>
                <div className="space-y-3 p-4">
                  <div>
                    <p className="break-all text-xs font-semibold text-[#3B2117]">{asset.publicId}</p>
                    <p className="mt-1 text-[11px] text-[#8C6D5E]">
                      {asset.width} × {asset.height} · {asset.format.toUpperCase()} · {formatBytes(asset.bytes)}
                    </p>
                    {asset.folder && <p className="mt-1 truncate text-[11px] text-[#8C6D5E]">{asset.folder}</p>}
                  </div>
                  {referenceCount > 0 && (
                    <ul className="space-y-1 border-t border-[#F0E5D9] pt-2 text-[11px] text-[#7A5B4C]">
                      {asset.references.map((reference, index) => (
                        <li key={`${reference.type}-${reference.name}-${index}`}>
                          {reference.type}: {reference.name}{reference.active ? ' · Active' : ''}
                        </li>
                      ))}
                    </ul>
                  )}
                  <button
                    type="button"
                    onClick={() => void copyImageUrl(asset)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF7F3]"
                  >
                    <Copy className="h-4 w-4" />
                    Copy image URL
                  </button>
                  <button
                    type="button"
                    disabled={pendingId !== null}
                    onClick={() => void deleteAsset(asset)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F0D8D4] px-3 py-2 text-xs font-semibold text-[#A83227] hover:bg-[#FDE9E7] disabled:opacity-50"
                  >
                    {pendingId === asset.publicId
                      ? <RefreshCw className="h-4 w-4 animate-spin" />
                      : <Trash2 className="h-4 w-4" />}
                    Delete image
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {previewAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewAsset.publicId}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D120E]/85 p-4"
          onClick={() => setPreviewAsset(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewAsset(null)}
              aria-label="Close image preview"
              className="absolute -right-2 -top-2 z-10 rounded-full bg-white p-2 text-[#3B2117]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={previewAsset.url}
              alt={previewAsset.publicId}
              className="max-h-[80vh] max-w-full object-contain"
            />
            <a
              href={previewAsset.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#3B2117]"
            >
              Open original image
            </a>
          </div>
        </div>
      )}

      {legacyBannerImages.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#3B2117]">Legacy embedded banner images</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {legacyBannerImages.map((banner) => (
              <article
                key={banner.id}
                className="overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white"
              >
                <div className="aspect-[4/3] bg-[#F1DFD0]">
                  <img src={banner.image} alt={banner.title} className="h-full w-full object-contain" />
                </div>
                <div className="space-y-3 p-4">
                  <p className="text-xs font-semibold text-[#3B2117]">{banner.title}</p>
                  <p className="text-[11px] text-[#8C6D5E]">
                    This older banner upload is embedded in the local CMS snapshot.
                  </p>
                  <button
                    type="button"
                    onClick={() => void removeLegacyBannerImage(banner.id, banner.title)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F0D8D4] px-3 py-2 text-xs font-semibold text-[#A83227] hover:bg-[#FDE9E7]"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove embedded image
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="flex items-center justify-between rounded-2xl border border-[#EAE0D5] bg-white px-4 py-3">
        <button
          type="button"
          disabled={loading || cursors.length <= 1}
          onClick={() => setCursors((current) => current.slice(0, -1))}
          className="rounded-lg border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#5A3E31] disabled:opacity-40"
        >
          Previous
        </button>
        <span className="text-xs text-[#7A5B4C]">Page {cursors.length}</span>
        <button
          type="button"
          disabled={loading || !nextCursor}
          onClick={() => nextCursor && setCursors((current) => [...current, nextCursor])}
          className="rounded-lg border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#5A3E31] disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

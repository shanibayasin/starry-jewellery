'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshCw, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { useAdmin } from '@/context/AdminContext';
import { DELETED_IMAGE_FALLBACK, referencesCloudinaryImage } from '@/lib/cloudinaryImage';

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
  const [search, setSearch] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);

  const cursor = cursors[cursors.length - 1];
  const loadAssets = useCallback(async (pageCursor?: string) => {
    setLoading(true);
    setFeedback(null);
    try {
      const query = pageCursor ? `?next_cursor=${encodeURIComponent(pageCursor)}` : '';
      const response = await fetch(`/api/admin/media${query}`, {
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
    void loadAssets(cursor);
  }, [cursor, loadAssets]);

  const visibleAssets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return assets.filter((asset) => {
      const bannerReferences = homepageConfig.promoBanners.filter((banner) =>
        referencesCloudinaryImage(banner.image, asset.publicId)
      );
      const isUsed = asset.references.length > 0 || bannerReferences.length > 0;
      if (filter === 'used' && !isUsed) return false;
      if (filter === 'orphaned' && isUsed) return false;
      return (
        !query ||
        asset.publicId.toLowerCase().includes(query) ||
        asset.folder.toLowerCase().includes(query)
      );
    });
  }, [assets, filter, homepageConfig.promoBanners, search]);
  const legacyBannerImages = homepageConfig.promoBanners.filter((banner) =>
    banner.image.startsWith('data:image/')
  );

  const deleteAsset = async (asset: MediaAsset) => {
    const banners = homepageConfig.promoBanners.filter((banner) =>
      referencesCloudinaryImage(banner.image, asset.publicId)
    );
    const references = [
      ...asset.references,
      ...banners.map((banner) => ({
        type: 'Homepage banner',
        name: banner.title,
        active: banner.active,
      })),
    ];
    const referenceSummary = references.length
      ? `\n\nThis image is used by:\n${references
          .map((reference) => `• ${reference.type}: ${reference.name}${reference.active ? ' (active)' : ''}`)
          .join('\n')}\n\nThose MongoDB references will be replaced with a local fallback image.`
      : '\n\nNo active database references were found.';

    if (!window.confirm(`Permanently delete this Cloudinary image?\n\n${asset.publicId}${referenceSummary}\n\nThis cannot be undone.`)) {
      return;
    }

    setPendingId(asset.publicId);
    setFeedback(null);
    try {
      const response = await fetch('/api/admin/media', {
        method: 'DELETE',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publicId: asset.publicId, confirmUsed: true }),
      });
      if (!response.ok) throw await readError(response, 'Could not delete the image.');

      if (banners.length > 0) {
        updateHomepageConfig({
          promoBanners: homepageConfig.promoBanners.map((banner) =>
            referencesCloudinaryImage(banner.image, asset.publicId)
              ? { ...banner, image: DELETED_IMAGE_FALLBACK }
              : banner
          ),
        });
      }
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

  const removeLegacyBannerImage = (bannerId: string, title: string) => {
    if (!window.confirm(`Remove the embedded image from "${title}"?\n\nThis legacy image is stored in the browser snapshot, not Cloudinary.`)) {
      return;
    }
    updateHomepageConfig({
      promoBanners: homepageConfig.promoBanners.map((banner) =>
        banner.id === bannerId ? { ...banner, image: DELETED_IMAGE_FALLBACK } : banner
      ),
    });
    setFeedback({ message: 'Legacy embedded banner image removed.', isError: false });
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Media Library"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Media Library' }]}
        actions={
          <button
            type="button"
            onClick={() => void loadAssets(cursor)}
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
          placeholder="Search public ID or folder"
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
            const bannerReferences = homepageConfig.promoBanners.filter((banner) =>
              referencesCloudinaryImage(banner.image, asset.publicId)
            );
            const referenceCount = asset.references.length + bannerReferences.length;
            return (
              <article
                key={asset.publicId}
                className="overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]"
              >
                <div className="relative aspect-[4/3] bg-[#F1DFD0]">
                  <img src={asset.url} alt={asset.publicId} className="h-full w-full object-contain" />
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
                      {bannerReferences.map((banner) => (
                        <li key={banner.id}>Homepage banner: {banner.title}{banner.active ? ' · Active' : ''}</li>
                      ))}
                    </ul>
                  )}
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
                    onClick={() => removeLegacyBannerImage(banner.id, banner.title)}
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

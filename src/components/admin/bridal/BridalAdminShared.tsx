'use client';

import { useState, type ReactNode } from 'react';
import { Trash2 } from 'lucide-react';
import { uploadAdminImage } from '@/lib/adminImageUpload';

export async function bridalAdminRequest<T>(
  url: string,
  init?: RequestInit
): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const response = await fetch(url, {
    credentials: 'same-origin',
    cache: 'no-store',
    ...init,
    headers,
  });
  let result: (T & { error?: string }) | undefined;
  try {
    result = (await response.json()) as T & { error?: string };
  } catch {
    throw new Error(`The server returned an invalid response (HTTP ${response.status}).`);
  }
  if (!response.ok) {
    throw new Error(result?.error || `Request failed with HTTP ${response.status}.`);
  }
  return result as T;
}

export function BridalImageUpload({
  image,
  folder,
  maxBytes,
  onChange,
  onRemove,
  removeLabel = 'Remove image',
}: {
  image: string;
  folder: string;
  maxBytes?: number;
  onChange: (image: string, publicId: string) => void;
  onRemove: () => void;
  removeLabel?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleUpload(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const uploaded = await uploadAdminImage(file, { folder, maxBytes });
      onChange(uploaded.url, uploaded.publicId);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      {image ? (
        <img src={image} alt="Selected Bridal image preview" className="h-36 w-full rounded-xl border border-[#E8DCCB] object-cover" />
      ) : (
        <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-[#CDBBA8] bg-[#FAF5EF] text-xs text-[#8A7363]">
          Select an image from Cloudinary
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <label className="inline-flex cursor-pointer items-center rounded-lg border border-[#D8C5B2] bg-white px-3 py-2 text-xs font-semibold text-[#5A2E1B] hover:bg-[#FFF8F1]">
          {uploading ? 'Uploading…' : image ? 'Change image' : 'Upload image'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            disabled={uploading}
            onChange={(event) => {
              void handleUpload(event.target.files?.[0]);
              event.currentTarget.value = '';
            }}
          />
        </label>
        {image && (
          <button
            type="button"
            disabled={uploading}
            onClick={onRemove}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {removeLabel}
          </button>
        )}
      </div>
      {error && <p role="alert" className="text-xs text-[#A53C31]">{error}</p>}
    </div>
  );
}

export function BridalPageHeader({
  eyebrow = 'Bridal Management',
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A16D3C]">{eyebrow}</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-[#3B2117]">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-[#7A5B4C]">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function BridalNotice({ error, success }: { error: string; success: string }) {
  if (!error && !success) return null;
  return (
    <p
      role={error ? 'alert' : 'status'}
      className={`mb-4 rounded-xl px-4 py-3 text-sm ${
        error
          ? 'border border-red-200 bg-red-50 text-red-800'
          : 'border border-emerald-200 bg-emerald-50 text-emerald-800'
      }`}
    >
      {error || success}
    </p>
  );
}

export const bridalInputClass =
  'w-full rounded-lg border border-[#E5D7C8] bg-white px-3 py-2.5 text-sm text-[#3B2117] outline-none focus:border-[#A16D3C]';

export const bridalButtonClass =
  'inline-flex items-center justify-center rounded-lg bg-[#5A2E1B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#74432D] disabled:cursor-not-allowed disabled:opacity-60';

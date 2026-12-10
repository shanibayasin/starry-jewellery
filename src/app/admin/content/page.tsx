'use client';

import React, { useEffect, useState } from 'react';
import { FileText, Save } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';

export default function AdminContentPagesPage() {
  const { contentPages, updateContentPage } = useAdmin();
  const [selectedId, setSelectedId] = useState(contentPages[0]?.id ?? '');

  const activePage = contentPages.find((p) => p.id === selectedId) ?? contentPages[0];

  const [title, setTitle] = useState(activePage?.title ?? '');
  const [slug, setSlug] = useState(activePage?.slug ?? '');
  const [metaDescription, setMetaDescription] = useState(
    activePage?.metaDescription ?? ''
  );
  const [body, setBody] = useState(activePage?.body ?? '');
  const [status, setStatus] = useState<'Published' | 'Draft'>(
    activePage?.status ?? 'Published'
  );

  useEffect(() => {
    if (!activePage) return;
    setTitle(activePage.title);
    setSlug(activePage.slug);
    setMetaDescription(activePage.metaDescription);
    setBody(activePage.body);
    setStatus(activePage.status);
  }, [activePage]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePage) return;
    updateContentPage(activePage.id, {
      title: title.trim() || activePage.title,
      slug: slug.trim() || activePage.slug,
      metaDescription: metaDescription.trim(),
      body: body.trim(),
      status,
    });
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Content Pages"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Content Pages' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left List of 7 CMS Pages */}
        <div className="lg:col-span-4 rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-2">
          <h2 className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-[#8C6D5E]">
            Storefront Pages ({contentPages.length})
          </h2>
          {contentPages.map((pg) => {
            const active = pg.id === activePage?.id;
            return (
              <button
                key={pg.id}
                type="button"
                onClick={() => setSelectedId(pg.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-3 text-left transition cursor-pointer ${
                  active
                    ? 'bg-[#5A2E1B] text-[#FFF8F1]'
                    : 'bg-[#FAF7F3] text-[#3B2117] hover:bg-[#F1DFD0]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="h-4 w-4 shrink-0 opacity-80" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{pg.title}</p>
                    <p
                      className={`truncate text-[10px] ${
                        active ? 'text-[#EAD8C7]' : 'text-[#8C6D5E]'
                      }`}
                    >
                      /{pg.slug} • Updated {pg.updatedAt}
                    </p>
                  </div>
                </div>
                {!active && <AdminStatusBadge status={pg.status} />}
              </button>
            );
          })}
        </div>

        {/* Page Editor */}
        {activePage && (
          <form
            onSubmit={handleSave}
            className="lg:col-span-8 rounded-2xl border border-[#EAE0D5] bg-white p-5 sm:p-6 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E8DE] pb-4">
              <div>
                <h2 className="text-base font-bold text-[#3B2117]">
                  Editing: {activePage.title}
                </h2>
                <p className="text-[11px] text-[#7A5B4C]">
                  Last updated on {activePage.updatedAt}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'Published' | 'Draft')}
                  aria-label="Page status"
                  className="rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs font-semibold text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Page</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  Page Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                SEO Meta Description
              </label>
              <input
                type="text"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B2117] mb-1">
                Page Content
              </label>
              <textarea
                rows={9}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-xs leading-relaxed text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface AdminPageHeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export function AdminPageHeader({ title, breadcrumbs, actions }: AdminPageHeaderProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="font-sans text-[22px] sm:text-2xl font-bold tracking-tight text-[#3B2117]">
          {title}
        </h1>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mt-1 flex flex-wrap items-center gap-1 text-xs text-[#8C6D5E]"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={`${crumb.label}-${idx}`}>
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#B59C8E]" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#5A2E1B] transition">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[#5A3E31]">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

const BADGE_STYLES: Record<string, string> = {
  Published: 'bg-[#E6F4EA] text-[#226A3E]',
  Delivered: 'bg-[#E6F4EA] text-[#226A3E]',
  Approved: 'bg-[#E6F4EA] text-[#226A3E]',
  Paid: 'bg-[#E6F4EA] text-[#226A3E]',
  Active: 'bg-[#E6F4EA] text-[#226A3E]',
  VIP: 'bg-[#F3E6D0] text-[#6B3E12]',
  Processing: 'bg-[#F9ECD8] text-[#9A640E]',
  Pending: 'bg-[#FEF3D6] text-[#9E620A]',
  Draft: 'bg-[#EFE6DC] text-[#6E5346]',
  Inactive: 'bg-[#EFE6DC] text-[#6E5346]',
  Shipped: 'bg-[#EAF1FA] text-[#235789]',
  Refunded: 'bg-[#FDE9E7] text-[#A83227]',
  Cancelled: 'bg-[#FDE9E7] text-[#A83227]',
  Rejected: 'bg-[#FDE9E7] text-[#A83227]',
  'Out of Stock': 'bg-[#FDE9E7] text-[#A83227]',
  'Low Stock': 'bg-[#FEF3D6] text-[#9E620A]',
  'In Stock': 'bg-[#E6F4EA] text-[#226A3E]',
};

export function AdminStatusBadge({ status }: { status: string }) {
  const style = BADGE_STYLES[status] ?? 'bg-[#EFE6DC] text-[#5A3E31]';
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-semibold leading-none whitespace-nowrap ${style}`}
    >
      {status}
    </span>
  );
}

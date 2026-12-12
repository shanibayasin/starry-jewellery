'use client';

import { StarryLogo } from '@/components/ui/StarryLogo';

interface AdminBrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function AdminBrandLogo({ variant = 'dark', size = 'md' }: AdminBrandLogoProps) {
  return <StarryLogo variant={variant} size={size} />;
}

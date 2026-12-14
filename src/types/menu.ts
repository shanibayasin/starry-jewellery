import type { CategoryInfo } from '@/types/store';

export type MenuLinkKind = 'quick' | 'footer';

export interface MenuLink {
  id: string;
  kind: MenuLinkKind;
  label: string;
  href: string;
  groupLabel: string;
  sortOrder: number;
  isActive: boolean;
}

export interface MenuSettings {
  isEnabled: boolean;
  showCategories: boolean;
  showQuickLinks: boolean;
  showFooterLinks: boolean;
  showSearch: boolean;
}

export interface MenuData {
  settings: MenuSettings;
  categories: CategoryInfo[];
  quickLinks: MenuLink[];
  footerLinks: MenuLink[];
}

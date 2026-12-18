'use client';

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit2,
  Eye,
  EyeOff,
  ImagePlus,
  LoaderCircle,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { useAdmin } from '@/context/AdminContext';
import type { MenuData, MenuLink, MenuLinkKind, MenuSettings } from '@/types/menu';
import type { CategoryInfo } from '@/types/store';
import { uploadAdminImage } from '@/lib/adminImageUpload';
import { getCategoryDescendantIds } from '@/lib/categoryTree';
import { slugify } from '@/lib/validators';
import { CATEGORY_AUDIENCES, type CategoryAudience } from '@/types/category';

type MenuCategory = CategoryInfo & {
  id: string;
  menuOrder: number;
  showInMenu: boolean;
  isActive: boolean;
};

type MenuTab = 'categories' | 'quick' | 'footer' | 'settings';

interface CategoryForm {
  name: string;
  slug: string;
  description: string;
  audience: CategoryAudience;
  image: string;
  imagePosition: string;
  parentId: string;
}

interface LinkForm {
  label: string;
  href: string;
  groupLabel: string;
}

async function readJson<T>(response: Response, fallback: string): Promise<T> {
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || fallback);
  return data;
}

const EMPTY_CATEGORY_FORM: CategoryForm = {
  name: '',
  slug: '',
  description: '',
  audience: 'Women',
  image: '',
  imagePosition: 'center center',
  parentId: '',
};

const EMPTY_LINK_FORM: LinkForm = { label: '', href: '', groupLabel: '' };

function sortMenuCategories(categories: MenuCategory[]): MenuCategory[] {
  return [...categories].sort(
    (left, right) => left.menuOrder - right.menuOrder || left.name.localeCompare(right.name)
  );
}

function sortMenuLinks(links: MenuLink[], kind: MenuLinkKind): MenuLink[] {
  return links
    .filter((link) => link.kind === kind)
    .sort(
      (left, right) =>
        left.groupLabel.localeCompare(right.groupLabel) ||
        left.sortOrder - right.sortOrder ||
        left.label.localeCompare(right.label)
    );
}

export default function MenuManagementPage() {
  const { notify, openConfirm } = useAdmin();
  const [menu, setMenu] = useState<MenuData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<MenuTab>('categories');
  const [categoryEditorOpen, setCategoryEditorOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null);
  const [categoryForm, setCategoryForm] = useState<CategoryForm>(EMPTY_CATEGORY_FORM);
  const [categorySlugEdited, setCategorySlugEdited] = useState(false);
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const [savingCategory, setSavingCategory] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [linkEditorOpen, setLinkEditorOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<MenuLink | null>(null);
  const [linkForm, setLinkForm] = useState<LinkForm>(EMPTY_LINK_FORM);
  const [linkError, setLinkError] = useState<string | null>(null);
  const [savingLink, setSavingLink] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  const loadMenu = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/api/admin/menu-management', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      const result = await readJson<MenuData>(
        response,
        'Could not load menu management data.'
      );
      setMenu(result);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load menu settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMenu();
  }, [loadMenu]);

  const categories = useMemo(
    () =>
      sortMenuCategories((menu?.categories ?? []) as MenuCategory[]).filter(
        (category) => category.audience === 'Women' || category.audience === 'Men'
      ),
    [menu?.categories]
  );
  const allMenuCategories = useMemo(
    () => sortMenuCategories((menu?.categories ?? []) as MenuCategory[]),
    [menu?.categories]
  );
  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return categories;
    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(query) ||
        category.slug.toLowerCase().includes(query) ||
        category.description?.toLowerCase().includes(query)
    );
  }, [categories, search]);
  const descendantsOfEditingCategory = useMemo(
    () =>
      editingCategory
        ? getCategoryDescendantIds(allMenuCategories, editingCategory.id)
        : new Set<string>(),
    [allMenuCategories, editingCategory]
  );

  const currentLinkKind: MenuLinkKind = activeTab === 'footer' ? 'footer' : 'quick';
  const links = useMemo(
    () => sortMenuLinks(menu?.[currentLinkKind === 'quick' ? 'quickLinks' : 'footerLinks'] ?? [], currentLinkKind),
    [currentLinkKind, menu?.footerLinks, menu?.quickLinks]
  );
  const filteredLinks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return links;
    return links.filter(
      (link) =>
        link.label.toLowerCase().includes(query) ||
        link.href.toLowerCase().includes(query) ||
        link.groupLabel.toLowerCase().includes(query)
    );
  }, [links, search]);

  const startNewCategory = () => {
    setEditingCategory(null);
    setCategoryForm(EMPTY_CATEGORY_FORM);
    setCategorySlugEdited(false);
    setCategoryError(null);
    setCategoryEditorOpen(true);
  };

  const startEditCategory = (category: MenuCategory) => {
    setEditingCategory(category);
    setCategorySlugEdited(true);
    setCategoryForm({
      name: category.name,
      slug: category.slug,
      description: category.description ?? category.tagline,
      audience: category.audience,
      image: category.image,
      imagePosition: category.imagePosition ?? 'center center',
      parentId: category.parentId ?? '',
    });
    setCategoryError(null);
    setCategoryEditorOpen(true);
  };

  const uploadCategoryImage = async (file?: File) => {
    if (!file) return;
    setCategoryError(null);
    setUploadingImage(true);
    setUploadProgress(0);
    try {
      if (file.size === 0 || file.size > 5 * 1024 * 1024) {
        throw new Error('Category image must be a non-empty image of 5 MB or smaller.');
      }
      if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
        throw new Error('Use a JPEG, PNG, WebP, or AVIF category image.');
      }
      const uploaded = await uploadAdminImage(file, {
        folder: 'starry-jewellery/categories',
        maxBytes: 5 * 1024 * 1024,
        onProgress: setUploadProgress,
      });
      setCategoryForm((current) => ({ ...current, image: uploaded.url }));
      notify('Category image uploaded to Cloudinary.');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to upload category image.';
      setCategoryError(message);
      notify(message, 'warning');
    } finally {
      setUploadingImage(false);
      setUploadProgress(0);
    }
  };

  const saveCategory = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCategoryError(null);
    if (editingCategory && !editingCategory.updatedAt) {
      setCategoryError('Category version unavailable. Reload the menu before saving.');
      return;
    }
    if (categoryForm.description.trim().length < 20 || categoryForm.description.trim().length > 500) {
      setCategoryError('Category description must be between 20 and 500 characters.');
      return;
    }
    if (!slugify(categoryForm.slug)) {
      setCategoryError('Category slug must contain letters or numbers.');
      return;
    }
    setSavingCategory(true);
    const payload = {
      name: categoryForm.name.trim(),
      slug: slugify(categoryForm.slug),
      description: categoryForm.description.trim(),
      audience: categoryForm.audience,
      image: categoryForm.image.trim(),
      imagePosition: categoryForm.imagePosition.trim() || 'center center',
      parentId: categoryForm.parentId || null,
      isActive: editingCategory?.isActive ?? true,
      showInMenu: editingCategory?.showInMenu ?? true,
      ...(editingCategory ? { menuOrder: editingCategory.menuOrder } : {}),
      ...(editingCategory ? { expectedUpdatedAt: editingCategory.updatedAt } : {}),
    };

    try {
      const response = await fetch(
        editingCategory
          ? `/api/categories/${encodeURIComponent(editingCategory.id)}`
          : '/api/categories',
        {
          method: editingCategory ? 'PUT' : 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      await readJson<{ category: CategoryInfo }>(
        response,
        editingCategory ? 'Could not update category.' : 'Could not create category.'
      );
      await loadMenu();
      setCategoryEditorOpen(false);
      notify(editingCategory ? 'Menu category updated.' : 'Menu category created.');
    } catch (error) {
      setCategoryError(error instanceof Error ? error.message : 'Could not save this category.');
    } finally {
      setSavingCategory(false);
    }
  };

  const saveCategoryMenuState = async (
    category: MenuCategory,
    updates: { showInMenu?: boolean; menuOrder?: number }
  ) => {
    try {
      if (!category.updatedAt) throw new Error('Category version unavailable. Reload the menu.');
      const response = await fetch(`/api/categories/${encodeURIComponent(category.id)}`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updates, expectedUpdatedAt: category.updatedAt }),
      });
      const result = await readJson<{ category: CategoryInfo }>(response, 'Could not update menu category.');
      setMenu((current) =>
        current
          ? {
              ...current,
              categories: current.categories.map((item) =>
                item.id === category.id ? { ...item, ...result.category } : item
              ),
            }
          : current
      );
      notify(updates.showInMenu === undefined ? 'Category order saved.' : 'Menu visibility saved.');
    } catch (error) {
      notify(
        error instanceof Error ? error.message : 'Could not update menu category.',
        'warning'
      );
      await loadMenu();
    }
  };

  const moveCategory = (category: MenuCategory, direction: 'up' | 'down') => {
    const index = categories.findIndex((item) => item.id === category.id);
    const adjacent = categories[index + (direction === 'up' ? -1 : 1)];
    if (!adjacent) return;
    void (async () => {
      try {
        const [savedCategory, savedAdjacent] = await Promise.all([
          saveCategoryOrderRequest(category, adjacent.menuOrder),
          saveCategoryOrderRequest(adjacent, category.menuOrder),
        ]);
        setMenu((current) =>
          current
            ? {
                ...current,
                categories: current.categories.map((item) =>
                  item.id === category.id
                    ? { ...item, ...savedCategory }
                    : item.id === adjacent.id
                      ? { ...item, ...savedAdjacent }
                      : item
                ),
              }
            : current
        );
        notify('Menu category order saved.');
      } catch (error) {
        notify(error instanceof Error ? error.message : 'Could not reorder categories.', 'warning');
        await loadMenu();
      }
    })();
  };

  const saveCategoryOrderRequest = async (category: MenuCategory, menuOrder: number) => {
    if (!category.updatedAt) throw new Error('Category version unavailable. Reload the menu.');
    const response = await fetch(`/api/categories/${encodeURIComponent(category.id)}`, {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ menuOrder, expectedUpdatedAt: category.updatedAt }),
    });
    const result = await readJson<{ category: CategoryInfo }>(
      response,
      'Could not reorder categories.'
    );
    return result.category;
  };

  const deleteCategory = (category: MenuCategory) => {
    openConfirm({
      title: 'Delete category?',
      message: `Delete "${category.name}" from the shared category catalog? Products or child categories must be moved to another category first.`,
      confirmLabel: 'Delete category',
      onConfirm: () => {
        void (async () => {
          try {
            const response = await fetch(`/api/categories/${encodeURIComponent(category.id)}`, {
              method: 'DELETE',
              credentials: 'same-origin',
            });
            await readJson<{ ok: boolean }>(response, 'Could not delete category.');
            setMenu((current) =>
              current
                ? {
                    ...current,
                    categories: current.categories.filter((item) => item.id !== category.id),
                  }
                : current
            );
            notify(`"${category.name}" was deleted.`);
          } catch (error) {
            notify(error instanceof Error ? error.message : 'Could not delete category.', 'warning');
          }
        })();
      },
    });
  };

  const startNewLink = () => {
    setEditingLink(null);
    setLinkForm(EMPTY_LINK_FORM);
    setLinkError(null);
    setLinkEditorOpen(true);
  };

  const startEditLink = (link: MenuLink) => {
    setEditingLink(link);
    setLinkForm({
      label: link.label,
      href: link.href,
      groupLabel: link.groupLabel,
    });
    setLinkError(null);
    setLinkEditorOpen(true);
  };

  const saveLink = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingLink(true);
    setLinkError(null);
    try {
      const payload = {
        ...(editingLink ? {} : { kind: currentLinkKind }),
        label: linkForm.label.trim(),
        href: linkForm.href.trim(),
        groupLabel: currentLinkKind === 'footer' ? linkForm.groupLabel.trim() : '',
      };
      const response = await fetch(
        editingLink
          ? `/api/admin/menu-management/links/${encodeURIComponent(editingLink.id)}`
          : '/api/admin/menu-management/links',
        {
          method: editingLink ? 'PUT' : 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      await readJson<{ link: MenuLink }>(response, 'Could not save menu link.');
      await loadMenu();
      setLinkEditorOpen(false);
      notify(editingLink ? 'Link updated.' : 'Link added.');
    } catch (error) {
      setLinkError(error instanceof Error ? error.message : 'Could not save this link.');
    } finally {
      setSavingLink(false);
    }
  };

  const updateLink = async (link: MenuLink, updates: Partial<MenuLink>) => {
    try {
      const response = await fetch(
        `/api/admin/menu-management/links/${encodeURIComponent(link.id)}`,
        {
          method: 'PUT',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates),
        }
      );
      const result = await readJson<{ link: MenuLink }>(response, 'Could not update link.');
      setMenu((current) =>
        current
          ? {
              ...current,
              [link.kind === 'quick' ? 'quickLinks' : 'footerLinks']: current[
                link.kind === 'quick' ? 'quickLinks' : 'footerLinks'
              ].map((item) => (item.id === link.id ? result.link : item)),
            }
          : current
      );
      notify(updates.isActive === undefined ? 'Link order saved.' : 'Link visibility saved.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not update menu link.', 'warning');
      await loadMenu();
    }
  };

  const moveLink = (link: MenuLink, direction: 'up' | 'down') => {
    const siblings = links.filter(
      (item) => link.kind === 'quick' || item.groupLabel === link.groupLabel
    );
    const index = siblings.findIndex((item) => item.id === link.id);
    const adjacent = siblings[index + (direction === 'up' ? -1 : 1)];
    if (!adjacent) return;
    void (async () => {
      try {
        const [first, second] = await Promise.all([
          updateMenuLinkOrder(link.id, adjacent.sortOrder),
          updateMenuLinkOrder(adjacent.id, link.sortOrder),
        ]);
        setMenu((current) =>
          current
            ? {
                ...current,
                [link.kind === 'quick' ? 'quickLinks' : 'footerLinks']: current[
                  link.kind === 'quick' ? 'quickLinks' : 'footerLinks'
                ].map((item) =>
                  item.id === first.id ? first : item.id === second.id ? second : item
                ),
              }
            : current
        );
        notify('Link order saved.');
      } catch (error) {
        notify(error instanceof Error ? error.message : 'Could not reorder links.', 'warning');
        await loadMenu();
      }
    })();
  };

  const updateMenuLinkOrder = async (id: string, sortOrder: number) => {
    const response = await fetch(`/api/admin/menu-management/links/${encodeURIComponent(id)}`, {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sortOrder }),
    });
    const result = await readJson<{ link: MenuLink }>(response, 'Could not reorder links.');
    return result.link;
  };

  const deleteLink = (link: MenuLink) => {
    openConfirm({
      title: 'Delete menu link?',
      message: `Remove "${link.label}" from ${link.kind === 'quick' ? 'Quick Links' : 'Footer Links'}?`,
      confirmLabel: 'Delete link',
      onConfirm: () => {
        void (async () => {
          try {
            const response = await fetch(
              `/api/admin/menu-management/links/${encodeURIComponent(link.id)}`,
              { method: 'DELETE', credentials: 'same-origin' }
            );
            await readJson<{ ok: boolean }>(response, 'Could not delete link.');
            setMenu((current) =>
              current
                ? {
                    ...current,
                    [link.kind === 'quick' ? 'quickLinks' : 'footerLinks']: current[
                      link.kind === 'quick' ? 'quickLinks' : 'footerLinks'
                    ].filter((item) => item.id !== link.id),
                  }
                : current
            );
            notify('Menu link deleted.');
          } catch (error) {
            notify(error instanceof Error ? error.message : 'Could not delete menu link.', 'warning');
          }
        })();
      },
    });
  };

  const saveSettings = async (updates: Partial<MenuSettings>) => {
    if (!menu) return;
    const previousSettings = menu.settings;
    setMenu((current) =>
      current ? { ...current, settings: { ...current.settings, ...updates } } : current
    );
    setSavingSettings(true);
    try {
      const response = await fetch('/api/admin/menu-management', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      const result = await readJson<{ settings: MenuSettings }>(
        response,
        'Could not save menu settings.'
      );
      setMenu((current) => (current ? { ...current, settings: result.settings } : current));
      notify('Menu settings saved.');
    } catch (error) {
      setMenu((current) => (current ? { ...current, settings: previousSettings } : current));
      notify(error instanceof Error ? error.message : 'Could not save menu settings.', 'warning');
    } finally {
      setSavingSettings(false);
    }
  };

  const tabs: Array<{ id: MenuTab; label: string }> = [
    { id: 'categories', label: 'Categories' },
    { id: 'quick', label: 'Quick Links' },
    { id: 'footer', label: 'Footer Links' },
    { id: 'settings', label: 'Menu Settings' },
  ];

  if (loading) {
    return (
      <div className="space-y-5">
        <AdminPageHeader
          title="Menu Management"
          breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Menu Management' }]}
        />
        <div role="status" className="rounded-2xl border border-[#EAE0D5] bg-white p-8 text-sm text-[#7A5B4C]">
          <LoaderCircle className="mr-2 inline h-4 w-4 animate-spin" />
          Loading menu settings…
        </div>
      </div>
    );
  }

  if (loadError || !menu) {
    return (
      <div className="space-y-5">
        <AdminPageHeader
          title="Menu Management"
          breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Menu Management' }]}
        />
        <div role="alert" className="rounded-2xl border border-[#B94A3E]/30 bg-white p-6 text-sm text-[#8C2E24]">
          <p>{loadError ?? 'Menu data is unavailable.'}</p>
          <button
            type="button"
            onClick={() => void loadMenu()}
            className="mt-4 rounded-lg bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-white"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Menu Management"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Menu Management' }]}
        actions={
          activeTab === 'categories' ? (
            <button
              type="button"
              onClick={startNewCategory}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] transition hover:bg-[#462214]"
            >
              <Plus className="h-4 w-4" />
              Add Category
            </button>
          ) : activeTab === 'quick' || activeTab === 'footer' ? (
            <button
              type="button"
              onClick={startNewLink}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] transition hover:bg-[#462214]"
            >
              <Plus className="h-4 w-4" />
              Add Link
            </button>
          ) : null
        }
      />

      <section className="overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        <div className="flex flex-wrap gap-1 border-b border-[#EFE5DA] bg-[#FAF7F3] p-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setSearch('');
              }}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-[#5A2E1B] text-white shadow-sm'
                  : 'text-[#7A5B4C] hover:bg-white hover:text-[#3B2117]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {(activeTab === 'categories' || activeTab === 'quick' || activeTab === 'footer') && (
          <div className="flex flex-col gap-3 border-b border-[#F2E8DE] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <label className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7F71]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={
                  activeTab === 'categories' ? 'Search categories…' : 'Search links…'
                }
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-2.5 pl-10 pr-3 text-xs text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
              />
            </label>
            <p className="text-xs text-[#7A5B4C]">
              {activeTab === 'categories'
                ? `${filteredCategories.length} of ${categories.length} categories`
                : `${filteredLinks.length} of ${links.length} links`}
            </p>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="divide-y divide-[#F2E8DE]">
            {filteredCategories.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#7A5B4C]">
                {categories.length === 0
                  ? 'No categories are available yet. Add one to the shared category catalog.'
                  : 'No categories match your search.'}
              </div>
            ) : (
              filteredCategories.map((category, index) => (
                <article
                  key={category.id}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-[#EAE0D5] bg-[#F1DFD0]">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#9B7F71]">
                        <ImagePlus className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-bold text-[#3B2117]">{category.name}</h2>
                      <span className="rounded-md bg-[#F1DFD0] px-2 py-1 text-[10px] font-semibold text-[#5A2E1B]">
                        {category.audience}
                      </span>
                      <span
                        className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                          category.showInMenu
                            ? 'bg-[#E6F4EA] text-[#226A3E]'
                            : 'bg-[#EFE6DC] text-[#6E5346]'
                        }`}
                      >
                        {category.showInMenu ? 'Visible in menu' : 'Hidden from menu'}
                      </span>
                      {!category.isActive && (
                        <span className="rounded-md bg-[#FDE9E7] px-2 py-1 text-[10px] font-semibold text-[#A83227]">
                          Catalog inactive
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-xs text-[#7A5B4C]">
                      /category/{category.slug}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#8C6D5E]">
                      {category.tagline}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        void saveCategoryMenuState(category, { showInMenu: !category.showInMenu })
                      }
                      aria-label={`${category.showInMenu ? 'Hide' : 'Show'} ${category.name} in menu`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]"
                    >
                      {category.showInMenu ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {category.showInMenu ? 'Hide' : 'Show'}
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCategory(category, 'up')}
                      disabled={index === 0}
                      aria-label={`Move ${category.name} up`}
                      className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] hover:bg-[#FAF4ED] disabled:opacity-40"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCategory(category, 'down')}
                      disabled={index === filteredCategories.length - 1}
                      aria-label={`Move ${category.name} down`}
                      className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] hover:bg-[#FAF4ED] disabled:opacity-40"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditCategory(category)}
                      aria-label={`Edit ${category.name}`}
                      className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] hover:bg-[#FAF4ED]"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCategory(category)}
                      aria-label={`Delete ${category.name}`}
                      className="rounded-lg border border-[#B94A3E]/25 p-2 text-[#B94A3E] hover:bg-[#B94A3E]/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {(activeTab === 'quick' || activeTab === 'footer') && (
          <div className="divide-y divide-[#F2E8DE]">
            {filteredLinks.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#7A5B4C]">
                No links match your search. Add a link to publish it in the storefront.
              </div>
            ) : (
              filteredLinks.map((link) => {
                const siblings = links.filter(
                  (item) => link.kind === 'quick' || item.groupLabel === link.groupLabel
                );
                const siblingIndex = siblings.findIndex((item) => item.id === link.id);
                return (
                  <article
                    key={link.id}
                    className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-semibold text-[#3B2117]">{link.label}</h2>
                        <span
                          className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                            link.isActive
                              ? 'bg-[#E6F4EA] text-[#226A3E]'
                              : 'bg-[#EFE6DC] text-[#6E5346]'
                          }`}
                        >
                          {link.isActive ? 'Published' : 'Hidden'}
                        </span>
                        {link.groupLabel && (
                          <span className="rounded-md bg-[#F1DFD0] px-2 py-1 text-[10px] font-semibold text-[#5A2E1B]">
                            {link.groupLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-xs text-[#7A5B4C]">{link.href}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => void updateLink(link, { isActive: !link.isActive })}
                        aria-label={`${link.isActive ? 'Hide' : 'Publish'} ${link.label}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4D5C7] px-3 py-2 text-xs font-semibold text-[#5A3E31] hover:bg-[#FAF4ED]"
                      >
                        {link.isActive ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {link.isActive ? 'Hide' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => moveLink(link, 'up')}
                        disabled={siblingIndex === 0}
                        aria-label={`Move ${link.label} up`}
                        className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] hover:bg-[#FAF4ED] disabled:opacity-40"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveLink(link, 'down')}
                        disabled={siblingIndex === siblings.length - 1}
                        aria-label={`Move ${link.label} down`}
                        className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] hover:bg-[#FAF4ED] disabled:opacity-40"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => startEditLink(link)}
                        aria-label={`Edit ${link.label}`}
                        className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] hover:bg-[#FAF4ED]"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteLink(link)}
                        aria-label={`Delete ${link.label}`}
                        className="rounded-lg border border-[#B94A3E]/25 p-2 text-[#B94A3E] hover:bg-[#B94A3E]/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-4 p-4 sm:p-6">
            <div className="max-w-3xl">
              <h2 className="text-base font-bold text-[#3B2117]">Public menu visibility</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#7A5B4C]">
                Control the sections rendered by the storefront drawer. Changes are saved
                immediately and shown to visitors.
              </p>
            </div>
            {(
              [
                ['isEnabled', 'Enable storefront menu', 'Show the configured menu drawer content.'],
                ['showSearch', 'Show menu search', 'Allow shoppers to search and navigate to product results.'],
                ['showCategories', 'Show categories', 'Display active menu categories and category navigation.'],
                ['showQuickLinks', 'Show Quick Links', 'Display the curated navigation links in the drawer.'],
                ['showFooterLinks', 'Show Footer Links', 'Display managed link groups in the storefront footer.'],
              ] as const
            ).map(([key, label, description]) => (
              <label
                key={key}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-4"
              >
                <span>
                  <span className="block text-sm font-semibold text-[#3B2117]">{label}</span>
                  <span className="mt-1 block text-xs text-[#7A5B4C]">{description}</span>
                </span>
                <input
                  type="checkbox"
                  checked={menu.settings[key]}
                  disabled={savingSettings}
                  onChange={(event) => void saveSettings({ [key]: event.target.checked })}
                  className="h-4 w-4 shrink-0 accent-[#5A2E1B]"
                />
              </label>
            ))}
            <p role="status" className="flex items-center gap-1.5 text-xs text-[#7A5B4C]">
              {savingSettings ? (
                <>
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> Saving settings…
                </>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5 text-[#226A3E]" /> Settings are up to date
                </>
              )}
            </p>
          </div>
        )}
      </section>

      {categoryEditorOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#F2E8DE] pb-3">
              <div>
                <h2 className="text-base font-bold text-[#3B2117]">
                  {editingCategory ? 'Edit menu category' : 'Add menu category'}
                </h2>
                <p className="mt-1 text-xs text-[#7A5B4C]">
                  Categories are saved to the shared catalog used by products and storefront pages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCategoryEditorOpen(false)}
                aria-label="Close category editor"
                className="rounded-lg p-2 text-[#7A5B4C] hover:bg-[#FAF4ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={saveCategory} className="mt-4 space-y-4">
              {categoryError && (
                <p role="alert" className="rounded-xl border border-[#B94A3E]/30 bg-[#B94A3E]/10 px-3.5 py-2.5 text-xs text-[#8C2E24]">
                  {categoryError}
                </p>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold text-[#3B2117]">
                  Category name *
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={categoryForm.name}
                    onChange={(event) =>
                      setCategoryForm((current) => ({
                        ...current,
                        name: event.target.value,
                        ...(!editingCategory && !categorySlugEdited
                          ? { slug: event.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-') }
                          : {}),
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </label>
                <label className="text-xs font-semibold text-[#3B2117]">
                  Slug *
                  <input
                    required
                    maxLength={100}
                    value={categoryForm.slug}
                    onChange={(event) => {
                      setCategorySlugEdited(true);
                      setCategoryForm((current) => ({ ...current, slug: event.target.value }));
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                  />
                </label>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold text-[#3B2117]">
                  Audience
                  <select
                    value={categoryForm.audience}
                    onChange={(event) =>
                      setCategoryForm((current) => ({
                        ...current,
                        audience: event.target.value as CategoryAudience,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal text-[#3B2117]"
                  >
                    {CATEGORY_AUDIENCES.map((audience) => (
                      <option key={audience} value={audience}>{audience}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold text-[#3B2117]">
                  Parent category
                  <select
                    value={categoryForm.parentId}
                    onChange={(event) =>
                      setCategoryForm((current) => ({
                        ...current,
                        parentId: event.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal text-[#3B2117]"
                  >
                    <option value="">None</option>
                    {allMenuCategories
                      .filter(
                        (item) =>
                          item.id !== editingCategory?.id &&
                          !descendantsOfEditingCategory.has(item.id)
                      )
                      .map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                  </select>
                </label>
              </div>
              <label className="block text-xs font-semibold text-[#3B2117]">
                Description *
                <textarea
                  required
                  minLength={20}
                  maxLength={500}
                  rows={2}
                  value={categoryForm.description}
                  onChange={(event) =>
                    setCategoryForm((current) => ({ ...current, description: event.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal text-[#3B2117] focus:border-[#5A2E1B] focus:bg-white focus:outline-none"
                />
              </label>
              <div className="space-y-2 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="menu-category-image" className="text-xs font-semibold text-[#3B2117]">
                    Category image *
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D8B878] bg-white px-3 py-2 text-[11px] font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0]">
                    <ImagePlus className="h-3.5 w-3.5" />
                    {uploadingImage ? `Uploading ${uploadProgress}%` : 'Upload to Cloudinary'}
                    <input
                      id="menu-category-image"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={uploadingImage}
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        event.target.value = '';
                        void uploadCategoryImage(file);
                      }}
                      className="sr-only"
                    />
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  {categoryForm.image && (
                    <img
                      src={categoryForm.image}
                      alt="Category image preview"
                      className="h-14 w-16 rounded-lg object-cover"
                    />
                  )}
                  <input
                    required
                    type="text"
                    value={categoryForm.image}
                    onChange={(event) =>
                      setCategoryForm((current) => ({ ...current, image: event.target.value }))
                    }
                    placeholder="https://…"
                    className="min-w-0 flex-1 rounded-xl border border-[#E4D5C7] bg-white px-3 py-2.5 text-xs font-normal text-[#3B2117]"
                  />
                </div>
              </div>
              <label className="block text-xs font-semibold text-[#3B2117]">
                Image position
                <input
                  value={categoryForm.imagePosition}
                  onChange={(event) =>
                    setCategoryForm((current) => ({
                      ...current,
                      imagePosition: event.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal text-[#3B2117]"
                />
              </label>
              <div className="flex justify-end gap-2 border-t border-[#F2E8DE] pt-4">
                <button
                  type="button"
                  onClick={() => setCategoryEditorOpen(false)}
                  className="rounded-xl border border-[#E4D5C7] px-4 py-2.5 text-xs font-semibold text-[#5A3E31]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCategory || uploadingImage}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-xs font-semibold text-white disabled:cursor-wait disabled:opacity-60"
                >
                  {savingCategory ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                  {savingCategory ? 'Saving…' : 'Save category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {linkEditorOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2A150D]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#F2E8DE] pb-3">
              <h2 className="text-base font-bold text-[#3B2117]">
                {editingLink ? 'Edit link' : `Add ${currentLinkKind === 'quick' ? 'Quick' : 'Footer'} Link`}
              </h2>
              <button
                type="button"
                onClick={() => setLinkEditorOpen(false)}
                aria-label="Close link editor"
                className="rounded-lg p-2 text-[#7A5B4C] hover:bg-[#FAF4ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={saveLink} className="mt-4 space-y-4">
              {linkError && (
                <p role="alert" className="rounded-xl border border-[#B94A3E]/30 bg-[#B94A3E]/10 px-3.5 py-2.5 text-xs text-[#8C2E24]">
                  {linkError}
                </p>
              )}
              <label className="block text-xs font-semibold text-[#3B2117]">
                Link label *
                <input
                  required
                  maxLength={80}
                  value={linkForm.label}
                  onChange={(event) =>
                    setLinkForm((current) => ({ ...current, label: event.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal"
                />
              </label>
              <label className="block text-xs font-semibold text-[#3B2117]">
                Same-site destination *
                <input
                  required
                  maxLength={2048}
                  pattern="/(?!/).*"
                  value={linkForm.href}
                  onChange={(event) =>
                    setLinkForm((current) => ({ ...current, href: event.target.value }))
                  }
                  placeholder="/shop or /category/earrings"
                  className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal"
                />
                <span className="mt-1 block font-normal text-[#8C6D5E]">
                  Use a path starting with /; external destinations are disabled.
                </span>
              </label>
              {currentLinkKind === 'footer' && (
                <label className="block text-xs font-semibold text-[#3B2117]">
                  Footer group *
                  <input
                    required
                    maxLength={60}
                    value={linkForm.groupLabel}
                    onChange={(event) =>
                      setLinkForm((current) => ({
                        ...current,
                        groupLabel: event.target.value,
                      }))
                    }
                    placeholder="Shop jewellery"
                    className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2.5 text-xs font-normal"
                  />
                </label>
              )}
              <div className="flex justify-end gap-2 border-t border-[#F2E8DE] pt-4">
                <button
                  type="button"
                  onClick={() => setLinkEditorOpen(false)}
                  className="rounded-xl border border-[#E4D5C7] px-4 py-2.5 text-xs font-semibold text-[#5A3E31]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingLink}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-60"
                >
                  {savingLink ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                  {savingLink ? 'Saving…' : 'Save link'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

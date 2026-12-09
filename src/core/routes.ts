import type { Locale, Localized } from "@/i18n/config";
import { locales, isLocale } from "@/i18n/config";

/** Anything with localized category + tool slugs. */
interface Sluggable {
  slug: Localized;
}

export function homePath(locale: Locale): string {
  return `/${locale}/`;
}

export function categoryPath(locale: Locale, category: Sluggable): string {
  return `/${locale}/${category.slug[locale]}/`;
}

export function toolPath(locale: Locale, category: Sluggable, tool: Sluggable): string {
  return `/${locale}/${category.slug[locale]}/${tool.slug[locale]}/`;
}

/** Fixed pages that are not categories (same segment in every language). */
export const pages = ["favorites", "recent", "chains"] as const;
export type PageId = (typeof pages)[number];

export function pagePath(locale: Locale, page: PageId): string {
  return `/${locale}/${page}/`;
}

/**
 * Translate the current path into another language, e.g.
 * /tr/resim/resim-sikistir/ → /en/image/compress-image/.
 */
export function switchLocalePath(
  pathname: string,
  to: Locale,
  categories: (Sluggable & { id: string })[],
  tools: (Sluggable & { category: string })[],
): string {
  const [from, catSlug, toolSlug] = pathname.split("/").filter(Boolean);
  if (!from || !isLocale(from)) return homePath(to);
  if (!catSlug) return homePath(to);
  if ((pages as readonly string[]).includes(catSlug)) return `/${to}/${catSlug}/`;
  const cat = categories.find((c) => c.slug[from] === catSlug);
  if (!cat) return homePath(to);
  if (!toolSlug) return categoryPath(to, cat);
  const tool = tools.find((t) => t.category === cat.id && t.slug[from] === toolSlug);
  return tool ? toolPath(to, cat, tool) : categoryPath(to, cat);
}

export { locales };

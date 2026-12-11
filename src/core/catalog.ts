import type { Locale, Localized } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { categories, getCategory } from "./categories";
import type { CategoryId, CategoryMeta, ToolMeta } from "./types";
import type { IconName } from "./icons";
import { toolMetas } from "@/tools/metas.generated";

export { toolMetas };

/**
 * The slim, one-language view of the tools that the client shell needs
 * (menu, search, language switch). Built on the server once per layout so
 * the browser never downloads every tool's long texts.
 */
export interface CatalogTool {
  id: string;
  category: CategoryId;
  icon: IconName;
  slug: Localized;
  name: string;
  /** Loaded with the search words after the page is up (see CatalogProvider). */
  summary?: string;
  /**
   * Search-only text. Left out of the catalog every page carries (it was a
   * third of it); the search box loads it from /search-index/<locale>.json.
   */
  keywords?: string[];
  /** Name and keywords in the other languages, so "merge pdf" also works on /tr/. */
  altKeywords?: string[];
  accepts: string[];
  produces: string[];
  chainable: boolean;
  worker: boolean;
  multiple: boolean;
  featured: boolean;
  ai: boolean;
}

export interface CatalogCategory {
  id: CategoryId;
  color: string;
  icon: IconName;
  slug: Localized;
  name: string;
  count: number;
}

export interface Catalog {
  tools: CatalogTool[];
  categories: CatalogCategory[];
}

/** Per tool id: [summary, keywords, altKeywords]. Served as a static file, loaded after the page. */
export type SearchIndex = Record<string, [string, string[], string[]]>;

export function buildSearchIndex(locale: Locale): SearchIndex {
  return Object.fromEntries(
    toolMetas.map((t) => [
      t.id,
      [
        t.summary[locale],
        t.keywords[locale],
        locales
          .filter((l) => l !== locale)
          .flatMap((l) => [t.name[l], ...t.keywords[l]]),
      ],
    ]),
  );
}

export function buildCatalog(locale: Locale): Catalog {
  return {
    tools: toolMetas.map((t) => ({
      id: t.id,
      category: t.category,
      icon: t.icon,
      slug: t.slug,
      name: t.name[locale],
      accepts: t.io.accepts,
      produces: t.io.produces,
      chainable: t.chainable,
      worker: !!t.worker,
      multiple: !!t.io.multiple,
      featured: !!t.featured,
      ai: !!t.ai,
    })),
    categories: categories.map((c) => ({
      id: c.id,
      color: c.color,
      icon: c.icon,
      slug: c.slug,
      name: c.name[locale],
      count: toolMetas.filter((t) => t.category === c.id).length,
    })),
  };
}

export function getTool(id: string): ToolMeta | undefined {
  return toolMetas.find((t) => t.id === id);
}

export function findCategoryBySlug(
  locale: Locale,
  slug: string,
): CategoryMeta | undefined {
  return categories.find((c) => c.slug[locale] === slug);
}

export function findToolBySlug(
  locale: Locale,
  categorySlug: string,
  toolSlug: string,
): ToolMeta | undefined {
  const cat = findCategoryBySlug(locale, categorySlug);
  if (!cat) return undefined;
  return toolMetas.find(
    (t) => t.category === cat.id && t.slug[locale] === toolSlug,
  );
}

export function toolsInCategory(id: CategoryId): ToolMeta[] {
  return toolMetas.filter((t) => t.category === id);
}

/** Every [lang]/[category]/[tool] combination, for generateStaticParams. */
export function allToolParams() {
  return locales.flatMap((lang) =>
    toolMetas.map((t) => ({
      lang,
      category: getCategory(t.category)!.slug[lang],
      tool: t.slug[lang],
    })),
  );
}

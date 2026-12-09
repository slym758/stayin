import MiniSearch from "minisearch";
import type { CatalogTool } from "./catalog";

/**
 * Lowercase and strip accents so "sikistir" finds "sıkıştır" and
 * "PDF birlestir" finds "PDF birleştir". Turkish dotless ı and dotted İ
 * are handled before the generic accent strip.
 */
export function fold(text: string): string {
  return text
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .replace(/ı/g, "i")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function createToolSearch(tools: CatalogTool[]) {
  const index = new MiniSearch<CatalogTool>({
    fields: ["name", "keywords", "summary", "altKeywords"],
    storeFields: ["id"],
    extractField: (doc, field) => {
      const value = doc[field as keyof CatalogTool];
      return Array.isArray(value) ? value.join(" ") : String(value ?? "");
    },
    processTerm: (term) => fold(term),
    searchOptions: { boost: { name: 3, keywords: 2, altKeywords: 1 }, prefix: true, fuzzy: 0.2, combineWith: "AND" },
  });
  index.addAll(tools);
  const byId = new Map(tools.map((t) => [t.id, t]));

  return (query: string, limit = 12): CatalogTool[] => {
    const q = query.trim();
    if (!q) return tools.filter((t) => t.featured).slice(0, limit);
    return index
      .search(q)
      .slice(0, limit)
      .map((r) => byId.get(r.id as string)!)
      .filter(Boolean);
  };
}

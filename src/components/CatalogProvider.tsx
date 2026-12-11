"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Catalog, CatalogTool, SearchIndex } from "@/core/catalog";

const CatalogContext = createContext<Catalog | null>(null);

/* ───────────── tool details (summary + search words) ───────────── */

// Every page carries the slim catalog; summaries and search words live in
// /search-index/<locale>.json, fetched once per visit and cached by the browser.
const loaded = new Map<string, SearchIndex>();
const pending = new Map<string, Promise<SearchIndex>>();
const listeners = new Set<() => void>();

/** Starts loading tool summaries and search words (no-op once loaded or loading). */
export function loadToolDetails(locale: string): Promise<SearchIndex> {
  let p = pending.get(locale);
  if (!p) {
    p = fetch(`/search-index/${locale}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<SearchIndex>;
      })
      .then((data) => {
        loaded.set(locale, data);
        listeners.forEach((l) => l());
        return data;
      });
    p.catch(() => pending.delete(locale));
    pending.set(locale, p);
  }
  return p;
}

function useToolDetails(locale: string) {
  const [, bump] = useState(0);
  useEffect(() => {
    const l = () => bump((n) => n + 1);
    listeners.add(l);
    // Not needed for the first paint: fetch when the browser is idle.
    const start = () => void loadToolDetails(locale).catch(() => {});
    const idle = typeof requestIdleCallback === "function";
    const id = idle
      ? requestIdleCallback(start, { timeout: 3000 })
      : setTimeout(start, 1500);
    return () => {
      listeners.delete(l);
      if (idle) cancelIdleCallback(id as number);
      else clearTimeout(id);
    };
  }, [locale]);
  return loaded.get(locale) ?? null;
}

export function CatalogProvider({
  catalog,
  locale,
  children,
}: {
  catalog: Catalog;
  locale: string;
  children: ReactNode;
}) {
  const details = useToolDetails(locale);
  const value = useMemo(
    () =>
      details
        ? {
            ...catalog,
            tools: catalog.tools.map((t) => {
              const d = details[t.id];
              return d
                ? { ...t, summary: d[0], keywords: d[1], altKeywords: d[2] }
                : t;
            }),
          }
        : catalog,
    [catalog, details],
  );
  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog(): Catalog {
  const value = useContext(CatalogContext);
  if (!value)
    throw new Error("useCatalog must be used inside <CatalogProvider>");
  return value;
}

export function useTool(id: string): CatalogTool {
  const tool = useCatalog().tools.find((t) => t.id === id);
  if (!tool) throw new Error(`Unknown tool "${id}"`);
  return tool;
}

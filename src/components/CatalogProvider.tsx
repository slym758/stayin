"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Catalog, CatalogTool } from "@/core/catalog";

const CatalogContext = createContext<Catalog | null>(null);

export function CatalogProvider({
  catalog,
  children,
}: {
  catalog: Catalog;
  children: ReactNode;
}) {
  return (
    <CatalogContext.Provider value={catalog}>
      {children}
    </CatalogContext.Provider>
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

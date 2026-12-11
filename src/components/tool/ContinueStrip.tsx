"use client";

import Link from "next/link";
import { History } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { useCatalog } from "@/components/CatalogProvider";
import { useStore } from "@/core/storage";
import { toolPath } from "@/core/routes";
import { CatTile } from "@/components/ui/CatTile";

const copy = { tr: "Kaldığın yerden", en: "Pick up where you left off" };

/** One tap back to the tools this browser used last. Renders nothing on a first visit. */
export function ContinueStrip() {
  const { locale } = useI18n();
  const catalog = useCatalog();
  const recent = useStore("recent");
  const tools = recent
    .map((r) => catalog.tools.find((x) => x.id === r.id))
    .filter((x) => x !== undefined)
    .slice(0, 5);
  if (!tools.length) return null;
  return (
    <section aria-label={copy[locale]} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <p className="text-graphite flex shrink-0 items-center gap-1.5 text-sm font-semibold">
        <History size={16} aria-hidden="true" />
        {copy[locale]}
      </p>
      <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0">
        {tools.map((tool) => {
          const cat = catalog.categories.find((c) => c.id === tool.category)!;
          return (
            <li key={tool.id} className="shrink-0">
              <Link href={toolPath(locale, cat, tool)} className="bg-chalk border-ink flex min-h-11 items-center gap-2 rounded-full border py-1 pr-4 pl-1.5 text-sm font-semibold whitespace-nowrap">
                <CatTile icon={tool.icon} color={cat.color} size={14} className="size-8 rounded-full" />
                {tool.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

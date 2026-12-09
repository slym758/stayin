"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { useCatalog } from "@/components/CatalogProvider";
import { clearRecent, useStore } from "@/core/storage";
import { toolPath } from "@/core/routes";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

/** Favorites or recent tools, read from this browser's storage. */
export function SavedToolList({ kind }: { kind: "favorites" | "recent" }) {
  const { t, locale } = useI18n();
  const catalog = useCatalog();
  const favorites = useStore("favorites");
  const recent = useStore("recent");
  const ids = kind === "favorites" ? favorites : recent.map((r) => r.id);
  const tools = ids.map((id) => catalog.tools.find((x) => x.id === id)).filter((x) => x !== undefined);
  const copy = t[kind];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">{copy.title}</h1>
        {kind === "recent" && tools.length > 0 && <Button variant="ghost" onClick={() => void clearRecent()}>{t.recent.clear}</Button>}
      </div>
      {tools.length === 0 ? (
        <p className="border-line text-graphite mt-8 rounded-[12px] border-[1.5px] border-dashed p-8 text-center">{copy.empty}</p>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {tools.map((tool) => {
            const cat = catalog.categories.find((c) => c.id === tool.category)!;
            return (
              <li key={tool.id}>
                <Link href={toolPath(locale, cat, tool)} className="bg-chalk hover:bg-hover flex gap-3 rounded-[12px] border-[1.5px] border-ink p-4">
                  <span className="text-orange"><Icon name={tool.icon} size={20} /></span>
                  <span>
                    <span className="block font-semibold">{tool.name}</span>
                    <span className="text-graphite block text-sm">{tool.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

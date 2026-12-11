"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { useCatalog } from "@/components/CatalogProvider";
import { clearRecent, useStore } from "@/core/storage";
import { homePath, toolPath } from "@/core/routes";
import { History, Star } from "lucide-react";
import { CatTile, catStyle } from "@/components/ui/CatTile";
import { Button } from "@/components/ui/Button";

/** Favorites or recent tools, read from this browser's storage. */
export function SavedToolList({ kind }: { kind: "favorites" | "recent" }) {
  const { t, locale } = useI18n();
  const catalog = useCatalog();
  const favorites = useStore("favorites");
  const recent = useStore("recent");
  const ids = kind === "favorites" ? favorites : recent.map((r) => r.id);
  const tools = ids
    .map((id) => catalog.tools.find((x) => x.id === id))
    .filter((x) => x !== undefined);
  const copy = t[kind];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[clamp(32px,4.5vw,48px)] font-extrabold tracking-[-0.04em]">
          {copy.title}
        </h1>
        {kind === "recent" && tools.length > 0 && (
          <Button variant="ghost" onClick={() => void clearRecent()}>
            {t.recent.clear}
          </Button>
        )}
      </div>
      {tools.length === 0 ? (
        <div className="glass mt-8 grid justify-items-center gap-3 rounded-[28px] px-6 py-12 text-center">
          <span className="bg-ink text-paper grid size-14 place-items-center rounded-full">
            {kind === "favorites" ? (
              <Star size={24} aria-hidden="true" />
            ) : (
              <History size={24} aria-hidden="true" />
            )}
          </span>
          <p className="text-graphite max-w-[44ch]">{copy.empty}</p>
          <Link
            href={homePath(locale)}
            className="bg-ink mt-2 inline-flex min-h-11 items-center rounded-full px-5 font-semibold text-[var(--paper-solid)]"
          >
            {t.nav.home}
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {tools.map((tool) => {
            const cat = catalog.categories.find((c) => c.id === tool.category)!;
            return (
              <li key={tool.id}>
                <Link
                  href={toolPath(locale, cat, tool)}
                  style={catStyle(cat.color)}
                  className="bg-chalk lift border-ink flex gap-3 rounded-[20px] border p-4"
                >
                  <CatTile icon={tool.icon} color={cat.color} />
                  <span>
                    <span className="block font-semibold">{tool.name}</span>
                    <span className="text-graphite block text-sm">
                      {tool.summary}
                    </span>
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

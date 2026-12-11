"use client";

import Link from "next/link";
import { History, Star } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { useCatalog } from "@/components/CatalogProvider";
import { useStore } from "@/core/storage";
import { pagePath, toolPath } from "@/core/routes";
import { CatTile } from "@/components/ui/CatTile";

/** The visitor's own corner of the home page: last used and starred tools, from this browser only. */
export function HomePersonal() {
  const { t, locale } = useI18n();
  const catalog = useCatalog();
  const favorites = useStore("favorites");
  const recent = useStore("recent");
  const pick = (ids: string[]) =>
    ids
      .map((id) => catalog.tools.find((x) => x.id === id))
      .filter((x) => x !== undefined)
      .slice(0, 5);
  const panels = [
    {
      key: "recent",
      title: t.home.yourRecent,
      href: pagePath(locale, "recent"),
      icon: History,
      empty: t.home.recentEmpty,
      tools: pick(recent.map((r) => r.id)),
    },
    {
      key: "favorites",
      title: t.home.yourFavs,
      href: pagePath(locale, "favorites"),
      icon: Star,
      empty: t.home.favsEmpty,
      tools: pick(favorites),
    },
  ] as const;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {panels.map((p) => (
        <section
          key={p.key}
          aria-labelledby={`home-${p.key}`}
          className="glass rounded-[24px] p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2
              id={`home-${p.key}`}
              className="flex items-center gap-2 text-lg font-bold"
            >
              <p.icon size={18} aria-hidden="true" />
              {p.title}
            </h2>
            {p.tools.length > 0 && (
              <Link
                href={p.href}
                className="text-graphite hover:text-ink text-sm font-medium underline-offset-4 hover:underline"
              >
                {t.home.seeAll}
              </Link>
            )}
          </div>
          {p.tools.length === 0 ? (
            <p className="text-graphite border-line rounded-[16px] border border-dashed p-4 text-sm">
              {p.empty}
            </p>
          ) : (
            <ul className="space-y-1">
              {p.tools.map((tool) => {
                const cat = catalog.categories.find(
                  (c) => c.id === tool.category,
                )!;
                return (
                  <li key={tool.id}>
                    <Link
                      href={toolPath(locale, cat, tool)}
                      className="hover:bg-hover flex min-h-11 items-center gap-3 rounded-[14px] px-2 py-1.5"
                    >
                      <CatTile
                        icon={tool.icon}
                        color={cat.color}
                        size={14}
                        className="size-8 rounded-full"
                      />
                      <span className="min-w-0 flex-1 truncate font-semibold">
                        {tool.name}
                      </span>
                      <span className="text-graphite hidden text-xs sm:inline">
                        {cat.name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

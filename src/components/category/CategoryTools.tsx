"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Link2, Search, Star } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { useStore } from "@/core/storage";
import type { FormatKind } from "@/core/formats";
import { Icon } from "@/components/ui/Icon";
import { flowText } from "./Flow";
import type { TileData } from "./types";
import { ScrollRow } from "@/components/ui/ScrollRow";

type Sort = "recommended" | "az" | "recent";

export function CategoryTools({ tools }: { tools: TileData[] }) {
  const { t, locale } = useI18n();
  const recent = useStore("recent");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("recommended");
  const [kind, setKind] = useState<FormatKind | "all">("all");

  const kinds = useMemo(() => {
    const m = new Map<FormatKind, number>();
    for (const x of tools) m.set(x.kind, (m.get(x.kind) ?? 0) + 1);
    return [...m].sort((a, b) => b[1] - a[1]);
  }, [tools]);

  const fold = (s: string) => s.toLocaleLowerCase(locale);
  const q = fold(query.trim());
  const rank = new Map(recent.map((r, i) => [r.id, i]));
  const list = tools
    .map((x, i) => ({ x, i }))
    .filter(
      ({ x }) =>
        (kind === "all" || x.kind === kind) &&
        (!q || fold(`${x.name} ${x.summary}`).includes(q)),
    )
    .sort((a, b) => {
      if (sort === "az") return a.x.name.localeCompare(b.x.name, locale);
      if (sort === "recent")
        return (
          (rank.get(a.x.id) ?? 999) - (rank.get(b.x.id) ?? 999) || a.i - b.i
        );
      return Number(b.x.featured) - Number(a.x.featured) || a.i - b.i;
    })
    .map(({ x }) => x);

  const sorts: [Sort, string][] = [
    ["recommended", t.category.sortRecommended],
    ["az", t.category.sortAz],
    ["recent", t.category.sortRecent],
  ];
  const chip =
    "bg-chalk inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium whitespace-nowrap";

  return (
    <section aria-labelledby="all-tools">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="all-tools" className="text-2xl font-bold">
          {t.category.all}{" "}
          <span className="text-graphite text-base font-medium">
            {tools.length}
          </span>
        </h2>
        <div
          role="group"
          aria-label={t.category.sort}
          className="bg-chalk border-ink flex rounded-full border p-1"
        >
          {sorts.map(([v, label]) => (
            <button
              key={v}
              type="button"
              aria-pressed={sort === v}
              onClick={() => setSort(v)}
              className="hover:bg-hover aria-pressed:bg-ink aria-pressed:hover:bg-ink min-h-9 rounded-full px-3.5 text-sm font-medium aria-pressed:text-[var(--paper-solid)]"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
        <label className="bg-chalk focus-within:wash border-ink flex min-h-11 items-center gap-2 rounded-[14px] border px-3.5 md:w-80">
          <Search size={16} className="text-graphite" aria-hidden="true" />
          <span className="sr-only">{t.category.filter}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.category.filter}
            className="placeholder:text-graphite min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        {kinds.length > 1 && (
          <div className="min-w-0 flex-1">
            <ScrollRow>
              <div className="flex w-max gap-1.5 py-0.5">
                <button
                  type="button"
                  aria-pressed={kind === "all"}
                  onClick={() => setKind("all")}
                  className={`${chip} hover:bg-hover border-ink aria-pressed:bg-ink aria-pressed:text-[var(--paper-solid)]`}
                >
                  {t.category.allFormats}
                </button>
                {kinds.map(([k, n]) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={kind === k}
                    onClick={() => setKind(k)}
                    className={`${chip} hover:bg-hover border-ink aria-pressed:bg-ink aria-pressed:text-[var(--paper-solid)]`}
                  >
                    {t.formats[k]}{" "}
                    <span className="text-xs opacity-60">{n}</span>
                  </button>
                ))}
              </div>
            </ScrollRow>
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {format(t.category.shown, { n: list.length })}
      </p>
      {list.length === 0 ? (
        <p className="text-graphite mt-8">{t.category.empty}</p>
      ) : (
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x) => (
            <li key={x.id}>
              <Link
                href={x.href}
                className="group bg-chalk lift border-ink flex h-full flex-col rounded-[20px] border p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="cat-tile ease-soft grid size-10 place-items-center rounded-[16px] transition-transform group-hover:-translate-y-0.5">
                    <Icon name={x.icon} size={19} />
                  </span>
                  <span className="text-graphite flex items-center gap-1.5">
                    {x.featured && (
                      <Star
                        size={14}
                        aria-label={t.category.featured}
                        className="fill-current"
                      />
                    )}
                    {x.chainable && (
                      <Link2 size={14} aria-label={t.category.chain} />
                    )}
                    <ArrowUpRight
                      size={17}
                      className="text-ink -translate-x-1 opacity-0 ease-soft transition group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <h3 className="mt-3 font-semibold">{x.name}</h3>
                <p className="text-graphite mt-1 flex-1 text-sm">{x.summary}</p>
                {(x.from.length > 0 || x.to.length > 0) && (
                  <p className="text-graphite border-line mt-3 truncate border-t pt-2.5 text-xs font-medium">
                    {flowText(x.from, x.to)}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

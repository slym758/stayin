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
    .filter(({ x }) => (kind === "all" || x.kind === kind) && (!q || fold(`${x.name} ${x.summary}`).includes(q)))
    .sort((a, b) => {
      if (sort === "az") return a.x.name.localeCompare(b.x.name, locale);
      if (sort === "recent") return (rank.get(a.x.id) ?? 999) - (rank.get(b.x.id) ?? 999) || a.i - b.i;
      return Number(b.x.featured) - Number(a.x.featured) || a.i - b.i;
    })
    .map(({ x }) => x);

  const sorts: [Sort, string][] = [["recommended", t.category.sortRecommended], ["az", t.category.sortAz], ["recent", t.category.sortRecent]];
  const chip = "inline-flex h-8 items-center gap-1.5 rounded-full border-[1.5px] px-3 text-sm font-medium whitespace-nowrap";

  return (
    <section aria-labelledby="all-tools">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-ink pb-3">
        <h2 id="all-tools" className="text-2xl font-bold">
          {t.category.all} <span className="text-graphite font-mono text-base font-medium">{tools.length}</span>
        </h2>
        <div role="group" aria-label={t.category.sort} className="bg-chalk flex rounded-full border-[1.5px] border-ink p-0.5">
          {sorts.map(([v, label]) => (
            <button key={v} type="button" aria-pressed={sort === v} onClick={() => setSort(v)} className="aria-pressed:bg-ink aria-pressed:text-paper hover:bg-hover rounded-full px-3 py-1 text-sm font-medium aria-pressed:hover:bg-ink">
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
        <label className="bg-chalk focus-within:border-orange flex h-10 items-center gap-2 rounded-[10px] border-[1.5px] border-ink px-3 md:w-72">
          <Search size={16} className="text-graphite" aria-hidden="true" />
          <span className="sr-only">{t.category.filter}</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.category.filter} className="placeholder:text-graphite min-w-0 flex-1 bg-transparent text-sm outline-none" />
        </label>
        {kinds.length > 1 && (
          <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
            <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")} className={`${chip} aria-pressed:bg-ink aria-pressed:text-paper border-ink`}>
              {t.category.allFormats}
            </button>
            {kinds.map(([k, n]) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`${chip} aria-pressed:bg-ink aria-pressed:text-paper hover:bg-hover border-ink`}>
                {t.formats[k]} <span className="font-mono text-xs opacity-60">{n}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">{format(t.category.shown, { n: list.length })}</p>
      {list.length === 0 ? (
        <p className="text-graphite mt-8">{t.category.empty}</p>
      ) : (
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x) => (
            <li key={x.id}>
              <Link href={x.href} className="group bg-chalk flex h-full flex-col rounded-[14px] border-[1.5px] border-ink p-4 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--ink)]">
                <div className="flex items-start justify-between gap-2">
                  <span className="bg-paper text-orange group-hover:bg-orange grid size-10 place-items-center rounded-[10px] border-[1.5px] border-ink transition-colors group-hover:text-[#1A1915]">
                    <Icon name={x.icon} size={19} />
                  </span>
                  <span className="text-graphite flex items-center gap-1.5">
                    {x.featured && <Star size={14} aria-label={t.category.featured} className="fill-current" />}
                    {x.chainable && <Link2 size={14} aria-label={t.category.chain} />}
                    <ArrowUpRight size={17} className="text-ink -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-3 font-semibold">{x.name}</h3>
                <p className="text-graphite mt-1 flex-1 text-sm">{x.summary}</p>
                {(x.from.length > 0 || x.to.length > 0) && (
                  <p className="text-graphite mt-3 truncate border-t border-dashed border-line pt-2.5 font-mono text-[11px] tracking-wide uppercase">{flowText(x.from, x.to)}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

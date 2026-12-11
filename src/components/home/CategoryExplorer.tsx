"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IconName } from "@/core/icons";
import { CatTile, catStyle } from "@/components/ui/CatTile";
import { Icon } from "@/components/ui/Icon";

export interface ExplorerTool {
  id: string;
  name: string;
  summary: string;
  icon: IconName;
  href: string;
}

export interface ExplorerCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: IconName;
  count: number;
  countLabel: string;
  href: string;
  allLabel: string;
  tools: ExplorerTool[];
}

/**
 * Category browser on the home page: categories as tabs on one side, the
 * chosen category's best tools on the other. Every panel is in the HTML, so
 * all links stay crawlable; only the chosen one is shown.
 */
export function CategoryExplorer({ items, label, openLabel }: { items: ExplorerCategory[]; label: string; openLabel: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div className="glass grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[32px] lg:grid-cols-[264px_minmax(0,1fr)]">
      <div
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="no-scrollbar border-line flex gap-1.5 overflow-x-auto border-b p-3 lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0"
      >
        {items.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`explore-tab-${c.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`explore-panel-${c.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            style={catStyle(c.color)}
            className="hover:bg-hover aria-selected:bg-chalk relative flex aria-selected:outline aria-selected:outline-1 aria-selected:-outline-offset-1 aria-selected:outline-[color-mix(in_oklab,var(--cat-v)_55%,transparent)] min-h-12 shrink-0 items-center gap-3 rounded-[16px] py-1.5 pr-3 pl-1.5 text-left font-semibold whitespace-nowrap aria-selected:shadow-[inset_0_1px_0_var(--glass-hi),0_6px_18px_-8px_rgba(20,24,50,.35)] lg:whitespace-normal"
          >
            <CatTile icon={c.icon} color={c.color} size={16} className="size-9 rounded-[14px]" />
            <span className="flex-1">{c.name}</span>
            <span className="text-graphite text-xs font-medium tabular-nums">{c.count}</span>
          </button>
        ))}
      </div>

      {items.map((c, i) => {
        const [lead, ...rest] = c.tools;
        return (
          <section
            key={c.id}
            id={`explore-panel-${c.id}`}
            role="tabpanel"
            aria-labelledby={`explore-tab-${c.id}`}
            hidden={i !== active}
            style={catStyle(c.color)}
            className="relative overflow-hidden p-5 motion-safe:animate-[explore-in_.35s_cubic-bezier(.22,1,.36,1)] sm:p-8"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--cat-v)_32%,transparent),transparent_68%)]" />
            <Icon name={c.icon} size={260} className="pointer-events-none absolute -right-10 -bottom-16 text-[var(--cat-v)] opacity-[0.07]" />

            <header className="relative flex flex-wrap items-start gap-x-6 gap-y-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <CatTile icon={c.icon} color={c.color} size={28} className="size-16 rounded-[20px]" />
                <div className="min-w-0">
                  <h3 className="text-[clamp(28px,3.4vw,44px)] leading-none font-extrabold tracking-[-0.045em]">{c.name}</h3>
                  <p className="text-graphite mt-1.5">{c.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-right leading-none">
                  <span className="block text-5xl font-extrabold tracking-[-0.05em] text-[var(--cat-v)] tabular-nums">{c.count}</span>
                  <span className="text-graphite text-sm">{c.countLabel}</span>
                </p>
              </div>
            </header>

            <div className="relative mt-7 grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              {lead && (
                <Link href={lead.href} className="group wash lift border-ink flex min-h-56 flex-col justify-between gap-6 rounded-[26px] border p-6">
                  <CatTile icon={lead.icon} color={c.color} size={26} className="size-14 rounded-[20px]" />
                  <span>
                    <span className="block text-2xl leading-tight font-extrabold tracking-tight">{lead.name}</span>
                    <span className="text-graphite mt-1.5 block">{lead.summary}</span>
                    <span className="bg-ink mt-5 inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-[var(--paper-solid)]">
                      {openLabel}
                      <ArrowRight size={15} className="ease-soft transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              )}
              <ul className="grid grid-cols-[minmax(0,1fr)] content-start gap-2">
                {rest.map((tool, j) => (
                  <li key={tool.id} className={j >= 4 ? "hidden sm:block" : undefined}>
                    <Link href={tool.href} className="group bg-paper lift border-ink flex items-center gap-3 rounded-[18px] border p-2.5 pr-4">
                      <CatTile icon={tool.icon} color={c.color} size={15} className="size-9 rounded-[14px]" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">{tool.name}</span>
                        <span className="text-graphite block truncate text-xs">{tool.summary}</span>
                      </span>
                      <ArrowRight size={16} className="text-graphite ease-soft shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href={c.href} className="group bg-chalk border-ink relative mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold">
              {c.allLabel}
              <ArrowRight size={15} className="ease-soft transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </section>
        );
      })}
    </div>
  );
}

"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IconName } from "@/core/icons";
import { CatTile, catStyle } from "@/components/ui/CatTile";
import { Icon } from "@/components/ui/Icon";
import { ScrollRow } from "@/components/ui/ScrollRow";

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
  /** Drawing of what the lead tool does, shown on its big card. */
  preview?: ReactNode;
}

/**
 * Category browser on the home page: categories as tabs on one side, the
 * chosen category's best tools on the other. Every panel is in the HTML, so
 * all links stay crawlable; only the chosen one is shown.
 */
export function CategoryExplorer({
  items,
  label,
  openLabel,
}: {
  items: ExplorerCategory[];
  label: string;
  openLabel: string;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? active === last
          ? 0
          : active + 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? active === 0
            ? last
            : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div className="glass grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[32px] lg:grid-cols-[264px_minmax(0,1fr)]">
      <div className="border-line min-w-0 border-b lg:border-r lg:border-b-0">
        <ScrollRow>
          <div
            role="tablist"
            aria-label={label}
            onKeyDown={onKey}
            className="flex w-max gap-1.5 p-2.5 sm:p-3 lg:w-auto lg:flex-col"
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
                onClick={(e) => {
                  setActive(i);
                  e.currentTarget.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                    behavior: "smooth",
                  });
                }}
                style={catStyle(c.color)}
                className="hover:bg-hover aria-selected:bg-chalk relative flex min-h-12 w-[78px] shrink-0 flex-col items-center gap-1.5 rounded-[16px] px-1 py-2 text-center text-xs font-semibold aria-selected:shadow-[inset_0_1px_0_var(--glass-hi),0_6px_18px_-8px_rgba(20,24,50,.35)] aria-selected:outline aria-selected:outline-1 aria-selected:-outline-offset-1 aria-selected:outline-[color-mix(in_oklab,var(--cat-v)_55%,transparent)] lg:w-auto lg:flex-row lg:gap-3 lg:py-1.5 lg:pr-3 lg:pl-1.5 lg:text-left lg:text-base"
              >
                <CatTile
                  icon={c.icon}
                  color={c.color}
                  size={16}
                  className="size-9 rounded-[14px]"
                />
                <span className="w-full truncate lg:w-auto lg:flex-1">
                  {c.name}
                </span>
                <span className="text-graphite hidden text-xs font-medium tabular-nums lg:inline">
                  {c.count}
                </span>
              </button>
            ))}
          </div>
        </ScrollRow>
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
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--cat-v)_32%,transparent),transparent_68%)]"
            />
            <Icon
              name={c.icon}
              size={260}
              className="pointer-events-none absolute -right-10 -bottom-16 text-[var(--cat-v)] opacity-[0.07]"
            />

            <header className="relative flex flex-wrap items-start gap-x-6 gap-y-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <CatTile
                  icon={c.icon}
                  color={c.color}
                  size={28}
                  className="size-16 rounded-[20px]"
                />
                <div className="min-w-0">
                  <h3 className="text-[clamp(28px,3.4vw,44px)] leading-none font-extrabold tracking-[-0.045em]">
                    {c.name}
                  </h3>
                  <p className="text-graphite mt-1.5">{c.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-right leading-none">
                  <span className="block text-5xl font-extrabold tracking-[-0.05em] text-[var(--cat-v)] tabular-nums">
                    {c.count}
                  </span>
                  <span className="text-graphite text-sm">{c.countLabel}</span>
                </p>
              </div>
            </header>

            <div className="relative mt-7 grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              {lead && (
                <Link
                  href={lead.href}
                  className="group wash lift border-ink flex flex-col overflow-hidden rounded-[26px] border"
                >
                  <span
                    aria-hidden="true"
                    className="relative grid min-h-48 flex-1 place-items-center overflow-hidden px-6 pt-7 pb-4"
                  >
                    {c.preview ? (
                      <span className="grid w-full origin-center scale-[1.2] place-items-center">
                        {c.preview}
                      </span>
                    ) : (
                      <CatTile
                        icon={lead.icon}
                        color={c.color}
                        size={30}
                        className="size-20 rounded-[24px]"
                      />
                    )}
                  </span>
                  <span className="px-6 pb-6">
                    <span className="block text-2xl leading-tight font-extrabold tracking-tight">
                      {lead.name}
                    </span>
                    <span className="text-graphite mt-1.5 block">
                      {lead.summary}
                    </span>
                    <span className="bg-ink mt-5 inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-[var(--paper-solid)]">
                      {openLabel}
                      <ArrowRight
                        size={15}
                        className="ease-soft transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              )}
              <ul className="grid grid-cols-[minmax(0,1fr)] content-start gap-2">
                {rest.map((tool, j) => (
                  <li
                    key={tool.id}
                    className={j >= 4 ? "hidden sm:block" : undefined}
                  >
                    <Link
                      href={tool.href}
                      className="group bg-paper lift border-ink flex items-center gap-3 rounded-[18px] border p-2.5 pr-4"
                    >
                      <CatTile
                        icon={tool.icon}
                        color={c.color}
                        size={15}
                        className="size-9 rounded-[14px]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">
                          {tool.name}
                        </span>
                        <span className="text-graphite block truncate text-xs">
                          {tool.summary}
                        </span>
                      </span>
                      <ArrowRight
                        size={16}
                        className="text-graphite ease-soft shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={c.href}
              className="group bg-chalk border-ink relative mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold"
            >
              {c.allLabel}
              <ArrowRight
                size={15}
                className="ease-soft transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </section>
        );
      })}
    </div>
  );
}

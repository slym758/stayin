"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { useCatalog } from "@/components/CatalogProvider";
import { createToolSearch, fold } from "@/core/search";
import { useStore } from "@/core/storage";
import { categoryPath, toolPath } from "@/core/routes";
import { CatTile } from "@/components/ui/CatTile";
import type { CatalogTool, SearchIndex } from "@/core/catalog";

/** Bold the part of the name that matches the query (accent-free, so "sik" marks "sık"). */
function highlight(name: string, query: string): ReactNode {
  const q = fold(query.trim());
  const f = fold(name);
  const at = q ? f.indexOf(q) : -1;
  if (at < 0 || f.length !== name.length) return name;
  return (
    <>
      {name.slice(0, at)}
      <mark className="rounded-[3px] bg-[color-mix(in_oklab,var(--cat)_45%,transparent)] px-px text-inherit">
        {name.slice(at, at + q.length)}
      </mark>
      {name.slice(at + q.length)}
    </>
  );
}

/**
 * Ctrl+K (or /) tool search. Empty, it offers recent and popular tools so the
 * common path needs no typing. Arrow keys move, Enter opens, Esc closes; the
 * result count is announced to screen readers. No match leads to categories,
 * never a dead end. Works on accent-free input and keyword synonyms.
 */
const indexes = new Map<string, Promise<SearchIndex>>();

function useSearchIndex(locale: string) {
  const [index, setIndex] = useState<{
    locale: string;
    data: SearchIndex;
  } | null>(null);
  useEffect(() => {
    let live = true;
    let p = indexes.get(locale);
    if (!p) {
      p = fetch(`/search-index/${locale}.json`).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<SearchIndex>;
      });
      p.catch(() => indexes.delete(locale));
      indexes.set(locale, p);
    }
    p.then((data) => live && setIndex({ locale, data })).catch(() => {});
    return () => {
      live = false;
    };
  }, [locale]);
  return index?.locale === locale ? index.data : null;
}

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const { t, locale } = useI18n();
  const catalog = useCatalog();
  const router = useRouter();
  const recent = useStore("recent");
  // Keywords and synonyms arrive in a small file of their own, fetched once.
  const keywords = useSearchIndex(locale);
  const search = useMemo(
    () =>
      createToolSearch(
        keywords
          ? catalog.tools.map((x) => ({
              ...x,
              keywords: keywords[x.id]?.[0],
              altKeywords: keywords[x.id]?.[1],
            }))
          : catalog.tools,
      ),
    [catalog.tools, keywords],
  );
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = query.trim().length > 0;

  const groups = useMemo(() => {
    if (typed) return [{ title: "", tools: search(query, 10) }];
    const recentTools = recent
      .map((r) => catalog.tools.find((x) => x.id === r.id))
      .filter((x): x is CatalogTool => !!x)
      .slice(0, 4);
    const popular = search("", 12)
      .filter((x) => !recentTools.includes(x))
      .slice(0, 8 - recentTools.length);
    return [
      { title: t.search.recentGroup, tools: recentTools },
      { title: t.search.featuredGroup, tools: popular },
    ].filter((g) => g.tools.length);
  }, [typed, query, search, recent, catalog.tools, t]);
  const flat = groups.flatMap((g) => g.tools);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    list.current
      ?.querySelector(`[data-i="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function go(index: number) {
    const tool = flat[index];
    if (!tool) return;
    const cat = catalog.categories.find((c) => c.id === tool.category)!;
    router.push(toolPath(locale, cat, tool));
    onClose();
  }

  let i = -1;
  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="glass text-ink m-auto mt-[10vh] w-[min(640px,calc(100%-20px))] overflow-hidden rounded-[24px] p-0 backdrop:bg-[#14182847] backdrop:backdrop-blur-md"
      aria-label={t.search.label}
    >
      <div className="border-line flex items-center gap-3 border-b px-4">
        <Search
          size={20}
          className="text-graphite shrink-0"
          aria-hidden="true"
        />
        <input
          autoFocus
          value={query}
          placeholder={t.search.hint}
          aria-label={t.search.label}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-activedescendant={
            flat.length ? `palette-opt-${active}` : undefined
          }
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => {
            setQuery(e.currentTarget.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => (flat.length ? (a + 1) % flat.length : 0));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) =>
                flat.length ? (a - 1 + flat.length) % flat.length : 0,
              );
            } else if (e.key === "Enter") {
              e.preventDefault();
              go(active);
            }
          }}
          className="min-w-0 flex-1 bg-transparent py-4 text-lg outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          className="hover:bg-hover grid size-10 shrink-0 place-items-center rounded-full"
          aria-label={t.search.close}
        >
          <X size={18} />
        </button>
      </div>

      <ul
        ref={list}
        id="palette-results"
        role="listbox"
        aria-label={t.search.label}
        className="max-h-[min(60vh,520px)] overflow-y-auto p-2"
      >
        {flat.length === 0 && (
          <li role="presentation" className="px-3 py-5">
            <p className="font-semibold">{t.search.empty}</p>
            <p className="text-graphite mt-1 text-sm">{t.search.noneHint}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {catalog.categories.slice(0, 8).map((c) => (
                <Link
                  key={c.id}
                  href={categoryPath(locale, c)}
                  onClick={onClose}
                  className="bg-chalk border-ink inline-flex min-h-10 items-center gap-2 rounded-full border py-1 pr-3.5 pl-1.5 text-sm font-medium"
                >
                  <CatTile
                    icon={c.icon}
                    color={c.color}
                    size={13}
                    className="size-7 rounded-full"
                  />
                  {c.name}
                </Link>
              ))}
            </div>
          </li>
        )}
        {groups.map((g) => (
          <li key={g.title || "results"} role="presentation">
            {g.title && (
              <p className="text-graphite px-3 pt-3 pb-1 text-xs font-semibold">
                {g.title}
              </p>
            )}
            <ul role="presentation">
              {g.tools.map((tool) => {
                i += 1;
                const n = i;
                const cat = catalog.categories.find(
                  (c) => c.id === tool.category,
                );
                const on = n === active;
                return (
                  <li
                    key={tool.id}
                    id={`palette-opt-${n}`}
                    data-i={n}
                    role="option"
                    aria-selected={on}
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      onMouseEnter={() => setActive(n)}
                      onClick={() => go(n)}
                      className={`flex min-h-12 w-full items-center gap-3 rounded-[14px] px-3 py-2 text-left ${on ? "bg-ink text-paper" : ""}`}
                    >
                      <CatTile
                        icon={tool.icon}
                        color={cat?.color}
                        size={16}
                        className="size-8 rounded-[16px]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">
                          {highlight(tool.name, typed ? query : "")}
                        </span>
                        <span
                          className={`block truncate text-sm ${on ? "opacity-75" : "text-graphite"}`}
                        >
                          {tool.summary}
                        </span>
                      </span>
                      <span
                        className={`hidden shrink-0 text-xs sm:block ${on ? "opacity-75" : "text-graphite"}`}
                      >
                        {cat?.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>

      <div className="border-line text-graphite hidden items-center gap-4 border-t px-4 py-2.5 text-xs sm:flex">
        <span>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> {t.search.keysMove}
        </span>
        <span>
          <Kbd>Enter</Kbd> {t.search.keysOpen}
        </span>
        <span>
          <Kbd>Esc</Kbd> {t.search.keysClose}
        </span>
        <span className="ml-auto" aria-live="polite">
          {typed
            ? flat.length
              ? format(t.search.found, { n: flat.length })
              : t.search.empty
            : ""}
        </span>
      </div>
    </dialog>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="border-line mr-1 inline-grid h-[22px] min-w-[22px] place-items-center rounded-md border px-1 font-sans text-[11px] font-semibold">
      {children}
    </kbd>
  );
}

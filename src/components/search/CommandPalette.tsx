"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/i18n/client";
import { useCatalog } from "@/components/CatalogProvider";
import { createToolSearch } from "@/core/search";
import { toolPath } from "@/core/routes";
import { CatTile } from "@/components/ui/CatTile";

/** Ctrl+K tool search. Works on accent-free input and keyword synonyms. */
export function CommandPalette({ onClose }: { onClose: () => void }) {
  const { t, locale } = useI18n();
  const catalog = useCatalog();
  const router = useRouter();
  const search = useMemo(() => createToolSearch(catalog.tools), [catalog.tools]);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = search(query);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function go(index: number) {
    const tool = results[index];
    if (!tool) return;
    const cat = catalog.categories.find((c) => c.id === tool.category)!;
    router.push(toolPath(locale, cat, tool));
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="bg-chalk text-ink m-auto mt-[12vh] w-[min(640px,calc(100%-32px))] rounded-[14px] border-[1.5px] border-ink p-0 shadow-[6px_6px_0_var(--ink)] backdrop:bg-[#1a191566]"
      aria-label={t.search.label}
    >
      <input
        autoFocus
        value={query}
        placeholder={t.search.hint}
        aria-label={t.search.label}
        onChange={(e) => {
          setQuery(e.currentTarget.value);
          setActive(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => Math.min(a + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          } else if (e.key === "Enter") {
            e.preventDefault();
            go(active);
          }
        }}
        className="w-full border-b-[1.5px] border-ink bg-transparent px-4 py-4 text-lg outline-none"
      />
      <ul role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
        {results.length === 0 && <li className="text-graphite px-3 py-6 text-center text-sm">{t.search.empty}</li>}
        {results.map((tool, i) => (
          <li key={tool.id} role="option" aria-selected={i === active}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onClick={() => go(i)}
              className={`flex w-full items-center gap-3 rounded-[9px] px-3 py-2.5 text-left ${i === active ? "bg-hover" : ""}`}
            >
              <CatTile icon={tool.icon} color={catalog.categories.find((c) => c.id === tool.category)?.color} size={16} className="size-8 rounded-[9px]" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{tool.name}</span>
                <span className="text-graphite block truncate text-sm">{tool.summary}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  );
}

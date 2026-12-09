"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { usePref, writePref } from "@/core/prefs";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { locales } from "@/i18n/config";
import { switchLocalePath } from "@/core/routes";
import { useCatalog } from "@/components/CatalogProvider";
import { useShell } from "./ShellContext";

function subscribeSystem(onChange: () => void) {
  const media = matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** Saved theme wins; otherwise follow the system setting. */
function useTheme() {
  const saved = usePref("stayin:theme", "");
  const systemDark = useSyncExternalStore(subscribeSystem, () => matchMedia("(prefers-color-scheme: dark)").matches, () => false);
  const dark = saved ? saved === "dark" : systemDark;
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    writePref("stayin:theme", next);
  };
  return { dark, toggle };
}

export function TopBar() {
  const { t, locale } = useI18n();
  const { categories, tools } = useCatalog();
  const { openSearch, openDrawer } = useShell();
  const pathname = usePathname();
  const { dark, toggle } = useTheme();

  return (
    <header className="bg-paper/90 sticky top-0 z-20 flex items-center gap-3 border-b-[1.5px] border-ink px-4 py-2.5 backdrop-blur sm:px-6">
      <button type="button" onClick={openDrawer} className="hover:bg-hover grid size-10 place-items-center rounded-lg md:hidden" aria-label={t.nav.openMenu}>
        <Menu size={20} />
      </button>
      <button type="button" onClick={openSearch} className="border-line bg-chalk text-graphite flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-[10px] border-[1.5px] px-3 text-left text-sm sm:max-w-md" aria-label={t.search.label}>
        <Search size={17} aria-hidden="true" />
        <span className="truncate">{t.search.hint}</span>
        <kbd className="border-line ml-auto hidden rounded border px-1.5 text-xs sm:inline">Ctrl K</kbd>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <nav aria-label={t.language.label} className="flex overflow-hidden rounded-full border-[1.5px] border-ink">
          {locales.map((l) => (
            <Link
              key={l}
              href={switchLocalePath(pathname, l, categories, tools)}
              hrefLang={l}
              aria-current={l === locale ? "true" : undefined}
              className="aria-[current=true]:bg-ink aria-[current=true]:text-paper grid min-h-9 place-items-center px-3 text-sm font-semibold uppercase"
            >
              {l}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={toggle} className="hover:bg-hover grid size-10 place-items-center rounded-lg" aria-label={dark ? t.theme.light : t.theme.dark}>
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </header>
  );
}

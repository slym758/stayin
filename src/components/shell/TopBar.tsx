"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { usePref, writePref } from "@/core/prefs";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { locales } from "@/i18n/config";
import { homePath, switchLocalePath } from "@/core/routes";
import { LogoMark } from "@/components/ui/Logo";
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
  const systemDark = useSyncExternalStore(
    subscribeSystem,
    () => matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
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

  // Phones: a full-width strip. Wide screens: a floating card matching the
  // sidebar (12px gap, 26px radius, same edge) over the page background, so
  // scrolled content never shows in the gap around it.
  return (
    <div className="sticky top-0 z-20 md:px-3 md:pt-3">
      <span
        aria-hidden="true"
        className="page-backdrop absolute inset-0 hidden md:block"
      />
      <header className="border-line md:border-[var(--edge)] relative flex items-center gap-3 border-b bg-[color-mix(in_oklab,var(--base)_45%,transparent)] px-4 py-2.5 backdrop-blur-xl backdrop-saturate-150 sm:px-6 md:rounded-[26px] md:border md:bg-[color-mix(in_oklab,var(--chalk)_72%,transparent)] md:px-3 md:shadow-[inset_0_1px_0_var(--glass-hi),var(--glass-shadow)]">
        <button
          type="button"
          onClick={openDrawer}
          className="hover:bg-hover grid size-11 place-items-center rounded-full md:hidden"
          aria-label={t.nav.openMenu}
        >
          <Menu size={20} />
        </button>
        <Link
          href={homePath(locale)}
          className="font-display flex items-center gap-2 text-xl font-extrabold tracking-tight md:hidden"
        >
          <LogoMark size={26} />
          stayin
        </Link>
        <button
          type="button"
          onClick={openSearch}
          className="border-ink bg-chalk text-graphite hidden min-h-11 min-w-0 flex-1 items-center gap-2 rounded-[14px] border px-3.5 text-left text-sm sm:max-w-md md:flex"
          aria-label={t.search.label}
        >
          <Search size={17} aria-hidden="true" />
          <span className="truncate">{t.search.hint}</span>
          <kbd className="border-line ml-auto hidden rounded border px-1.5 text-xs sm:inline">
            Ctrl K
          </kbd>
        </button>
        <div className="ml-auto flex items-center gap-2">
          <span
            className="border-ink bg-chalk text-graphite hidden items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold lg:inline-flex"
            title={t.home.noUpload}
          >
            <span
              className="bg-ok size-2 rounded-full shadow-[0_0_0_3px_color-mix(in_oklab,var(--ok)_25%,transparent)]"
              aria-hidden="true"
            />
            {t.tool.offlineReady}
          </span>
          <nav
            aria-label={t.language.label}
            className="bg-chalk border-ink flex overflow-hidden rounded-full border p-0.5"
          >
            {locales.map((l) => (
              <Link
                key={l}
                href={switchLocalePath(pathname, l, categories, tools)}
                hrefLang={l}
                aria-current={l === locale ? "true" : undefined}
                className="aria-[current=true]:bg-ink aria-[current=true]:text-[var(--paper-solid)] grid min-h-9 place-items-center rounded-full px-3 text-sm font-semibold uppercase"
              >
                {l}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggle}
            className="hover:bg-hover grid size-11 place-items-center rounded-full"
            aria-label={dark ? t.theme.light : t.theme.dark}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </header>
    </div>
  );
}

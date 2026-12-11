"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Link2, Search, Star } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { homePath, pagePath } from "@/core/routes";

/**
 * Bottom tab bar on phones: the five things people reach for most sit in the
 * thumb zone. Every target is at least 48px tall. Hidden from md up, where the
 * sidebar takes over.
 */
export function MobileTabs({
  onSearch,
  onMenu,
}: {
  onSearch: () => void;
  onMenu: () => void;
}) {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const tab =
    "flex min-h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-[18px] text-[11px] font-semibold whitespace-nowrap";
  const on = "bg-ink text-paper";
  const links = [
    { href: homePath(locale), icon: Home, label: t.nav.home },
    { href: pagePath(locale, "favorites"), icon: Star, label: t.nav.favorites },
    { href: pagePath(locale, "chains"), icon: Link2, label: t.nav.tabChains },
  ];
  const [home, favs, chains] = links.map((l) => {
    const active = pathname === l.href;
    const I = l.icon;
    return (
      <Link
        key={l.href}
        href={l.href}
        aria-current={active ? "page" : undefined}
        className={`${tab} ${active ? on : "text-graphite"}`}
      >
        <I size={20} aria-hidden="true" />
        {l.label}
      </Link>
    );
  });
  return (
    <nav
      aria-label={t.nav.quickNav}
      className="glass fixed inset-x-3 bottom-[calc(10px+env(safe-area-inset-bottom))] z-30 grid grid-cols-5 gap-1 rounded-[26px] p-1.5 md:hidden"
    >
      {home}
      <button
        type="button"
        onClick={onSearch}
        className={`${tab} text-graphite`}
      >
        <Search size={20} aria-hidden="true" />
        {t.nav.tabSearch}
      </button>
      {favs}
      {chains}
      <button type="button" onClick={onMenu} className={`${tab} text-graphite`}>
        <LayoutGrid size={20} aria-hidden="true" />
        {t.nav.tabCategories}
      </button>
    </nav>
  );
}

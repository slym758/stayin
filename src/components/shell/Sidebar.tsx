"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from "lucide-react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { useCatalog } from "@/components/CatalogProvider";
import { useShell } from "./ShellContext";
import {
  categoryPath,
  homePath,
  pagePath,
  toolPath,
  type PageId,
} from "@/core/routes";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { CatTile, catStyle } from "@/components/ui/CatTile";
import type { IconName } from "@/core/icons";

const TOOLS_PER_CATEGORY = 5;

interface Props {
  collapsed: boolean;
  drawerOpen: boolean;
  onToggleCollapsed: () => void;
  onCloseDrawer: () => void;
}

export function Sidebar({
  collapsed,
  drawerOpen,
  onToggleCollapsed,
  onCloseDrawer,
}: Props) {
  const { t, locale } = useI18n();
  const { categories, tools } = useCatalog();
  const { openSearch } = useShell();
  const pathname = usePathname();
  const activeCat = categories.find((c) =>
    pathname.startsWith(`/${locale}/${c.slug[locale]}/`),
  );
  const [open, setOpen] = useState<Set<string>>(
    () => new Set(activeCat ? [activeCat.id] : []),
  );
  // In the drawer the full menu always shows, whatever the desktop setting.
  const mini = collapsed && !drawerOpen;

  const nav: {
    page: PageId | "home";
    icon: IconName;
    label: string;
    badge?: string;
  }[] = [
    { page: "home", icon: "home", label: t.nav.home },
    { page: "recent", icon: "clock", label: t.nav.recent },
    { page: "favorites", icon: "star", label: t.nav.favorites },
    { page: "chains", icon: "link", label: t.nav.chains, badge: t.nav.new },
  ];

  const row =
    "flex min-h-10 w-full items-center gap-3 rounded-[12px] px-2.5 text-[15px] font-medium hover:bg-hover";
  const label = mini ? "sr-only" : "min-w-0 flex-1 truncate text-left";

  return (
    <aside
      aria-label={t.nav.tools}
      className={`bg-drawer border-ink fixed inset-y-2.5 left-2.5 z-40 flex w-[min(300px,86vw)] flex-col gap-1 overflow-y-auto overflow-x-hidden rounded-[26px] border p-3 transition-[transform,visibility] duration-300 md:sticky md:top-3 md:my-3 md:ml-3 md:h-[calc(100dvh-24px)] md:w-auto md:translate-x-0 md:visible ${drawerOpen ? "visible translate-x-0" : "invisible -translate-x-[calc(100%+20px)]"}`}
    >
      <div
        className={`mb-2 flex items-center ${mini ? "flex-col gap-2" : "justify-between"} px-1`}
      >
        <Link
          href={homePath(locale)}
          className="font-display flex items-center gap-2 text-[22px] font-extrabold tracking-tight"
        >
          <LogoMark size={28} />
          <span className={mini ? "sr-only" : ""}>stayin</span>
        </Link>
        <button
          type="button"
          onClick={onToggleCollapsed}
          className="hover:bg-hover hidden size-9 place-items-center rounded-lg md:grid"
          aria-label={collapsed ? t.nav.expand : t.nav.collapse}
        >
          {collapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <PanelLeftClose size={19} />
          )}
        </button>
        <button
          type="button"
          onClick={onCloseDrawer}
          className="hover:bg-hover grid size-9 place-items-center rounded-lg md:hidden"
          aria-label={t.nav.closeMenu}
        >
          <X size={19} />
        </button>
      </div>

      <button
        type="button"
        onClick={openSearch}
        className={`border-line bg-chalk text-graphite mb-2 flex min-h-10 items-center gap-2 rounded-[12px] border px-2.5 text-sm ${mini ? "justify-center" : ""}`}
        title={t.search.placeholder}
      >
        <Search size={17} aria-hidden="true" />
        <span className={mini ? "sr-only" : "flex-1 text-left"}>
          {t.search.placeholder}
        </span>
        {!mini && (
          <kbd className="border-line rounded border px-1.5 text-xs">
            Ctrl K
          </kbd>
        )}
      </button>

      <nav className="flex flex-col gap-0.5">
        {nav.map((n) => {
          const href =
            n.page === "home" ? homePath(locale) : pagePath(locale, n.page);
          const active = pathname === href;
          return (
            <Link
              key={n.page}
              href={href}
              title={mini ? n.label : undefined}
              aria-current={active ? "page" : undefined}
              className={`${row} ${mini ? "justify-center" : ""} ${active ? "bg-chalk font-semibold shadow-[inset_0_1px_0_var(--glass-hi),0_4px_14px_-6px_rgba(40,50,90,.3)]" : ""}`}
            >
              <Icon name={n.icon} />
              <span className={label}>{n.label}</span>
              {n.badge && !mini && (
                <span className="bg-ink rounded-full px-2 py-0.5 text-[11px] font-semibold text-[var(--paper-solid)]">
                  {n.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <p
        className={
          mini
            ? "sr-only"
            : "text-graphite px-2.5 pt-4 pb-1 text-xs font-semibold"
        }
      >
        {t.nav.tabCategories}
      </p>
      <ul className="flex flex-col gap-0.5">
        {categories.map((cat) => {
          const isOpen = open.has(cat.id) && !mini;
          const catTools = tools.filter((x) => x.category === cat.id);
          const catHref = categoryPath(locale, cat);
          return (
            <li key={cat.id} style={catStyle(cat.color)}>
              <div className="flex items-center gap-0.5">
                <Link
                  href={catHref}
                  title={mini ? cat.name : undefined}
                  aria-current={pathname === catHref ? "page" : undefined}
                  onClick={() =>
                    !mini && setOpen((s) => new Set(s).add(cat.id))
                  }
                  className={`${row} ${mini ? "justify-center" : ""} ${pathname === catHref ? "bg-chalk font-semibold shadow-[inset_0_1px_0_var(--glass-hi),0_4px_14px_-6px_rgba(40,50,90,.3)]" : activeCat?.id === cat.id ? "font-semibold" : ""}`}
                >
                  <CatTile
                    icon={cat.icon}
                    size={15}
                    className="size-[26px] rounded-[9px]"
                  />
                  <span className={label}>{cat.name}</span>
                  {!mini && (
                    <span className="text-graphite text-xs">{cat.count}</span>
                  )}
                </Link>
                {!mini && (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={format(
                      isOpen ? t.nav.hideTools : t.nav.showTools,
                      { name: cat.name },
                    )}
                    onClick={() =>
                      setOpen((s) => {
                        const next = new Set(s);
                        if (next.has(cat.id)) next.delete(cat.id);
                        else next.add(cat.id);
                        return next;
                      })
                    }
                    className="hover:bg-hover text-graphite grid size-10 shrink-0 place-items-center rounded-[9px]"
                  >
                    <ChevronRight
                      size={16}
                      className={`transition-transform ${isOpen ? "rotate-90" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
              {isOpen && (
                <ul className="pb-1.5 pl-9">
                  {catTools.slice(0, TOOLS_PER_CATEGORY).map((tool) => {
                    const href = toolPath(locale, cat, tool);
                    return (
                      <li key={tool.id}>
                        <Link
                          href={href}
                          aria-current={pathname === href ? "page" : undefined}
                          className="hover:bg-hover aria-[current=page]:bg-hover block truncate rounded-[7px] px-2 py-1.5 text-sm aria-[current=page]:font-semibold"
                        >
                          {tool.name}
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link
                      href={catHref}
                      className="text-graphite hover:bg-hover block rounded-[7px] px-2 py-1.5 text-sm"
                    >
                      {t.nav.allTools} ({cat.count})
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

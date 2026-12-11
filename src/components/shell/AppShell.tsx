"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { CommandPalette } from "@/components/search/CommandPalette";
import { ShellContext } from "./ShellContext";
import { usePref, writePref } from "@/core/prefs";
import { MobileTabs } from "./MobileTabs";

const COLLAPSE_KEY = "stayin:sidebar-collapsed";

/**
 * Dashboard frame: collapsible left sidebar on wide screens, slide-in drawer
 * on narrow ones, and a top bar with search, language and theme.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const collapsed = usePref(COLLAPSE_KEY, "0") === "1";
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile drawer after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawer(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
      // "/" opens search too, unless the person is typing somewhere.
      if (
        e.key === "/" &&
        !(e.target as HTMLElement)?.closest(
          "input, textarea, select, [contenteditable]",
        )
      ) {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === "Escape") setDrawer(false);
    };
    // The glass light follows the pointer across cards (fine pointers only).
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.<HTMLElement>(".lift");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    window.addEventListener("keydown", onKey);
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  function toggleCollapsed() {
    writePref(COLLAPSE_KEY, collapsed ? "0" : "1");
  }

  return (
    <ShellContext.Provider
      value={{
        openSearch: () => setSearch(true),
        openDrawer: () => setDrawer(true),
      }}
    >
      <div
        style={
          { "--sidebar-w": collapsed ? "84px" : "280px" } as React.CSSProperties
        }
        className={`min-h-dvh md:grid ${collapsed ? "md:grid-cols-[84px_minmax(0,1fr)]" : "md:grid-cols-[280px_minmax(0,1fr)]"}`}
      >
        <Sidebar
          collapsed={collapsed}
          drawerOpen={drawer}
          onToggleCollapsed={toggleCollapsed}
          onCloseDrawer={() => setDrawer(false)}
        />
        {drawer && (
          <div
            className="fixed inset-0 z-30 bg-[#14182866] backdrop-blur-[3px] md:hidden"
            onClick={() => setDrawer(false)}
            aria-hidden="true"
          />
        )}
        <div className="flex min-w-0 flex-col">
          <TopBar />
          <main
            id="main"
            className="flex-1 px-4 pt-6 pb-32 sm:px-6 md:pb-10 lg:px-10 lg:pt-8"
          >
            {children}
          </main>
        </div>
      </div>
      <MobileTabs
        onSearch={() => setSearch(true)}
        onMenu={() => setDrawer(true)}
      />
      {search && <CommandPalette onClose={() => setSearch(false)} />}
    </ShellContext.Provider>
  );
}

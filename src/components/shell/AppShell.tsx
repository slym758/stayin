"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { CommandPalette } from "@/components/search/CommandPalette";
import { ShellContext } from "./ShellContext";
import { usePref, writePref } from "@/core/prefs";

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
      if (e.key === "Escape") setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleCollapsed() {
    writePref(COLLAPSE_KEY, collapsed ? "0" : "1");
  }

  return (
    <ShellContext.Provider value={{ openSearch: () => setSearch(true), openDrawer: () => setDrawer(true) }}>
      <div className={`min-h-dvh md:grid ${collapsed ? "md:grid-cols-[68px_minmax(0,1fr)]" : "md:grid-cols-[264px_minmax(0,1fr)]"}`}>
        <Sidebar collapsed={collapsed} drawerOpen={drawer} onToggleCollapsed={toggleCollapsed} onCloseDrawer={() => setDrawer(false)} onExpand={() => collapsed && toggleCollapsed()} />
        {drawer && <div className="fixed inset-0 z-30 bg-[#1a191566] md:hidden" onClick={() => setDrawer(false)} aria-hidden="true" />}
        <div className="flex min-w-0 flex-col">
          <TopBar />
          <main id="main" className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">{children}</main>
        </div>
      </div>
      {search && <CommandPalette onClose={() => setSearch(false)} />}
    </ShellContext.Provider>
  );
}

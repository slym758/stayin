"use client";

import { useEffect, type ReactNode } from "react";

/**
 * Covers the content area (the sidebar stays on wide screens, everything on
 * phones) for full-page workspaces such as editors. The page behind it does
 * not scroll while it is open.
 */
export function FullPage({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, []);
  return (
    // On wide screens the workspace is a floating card that mirrors the
    // sidebar: same 12px gap, radius and edge, over the page background.
    <div className="page-backdrop fixed inset-0 z-50 md:left-[var(--sidebar-w,280px)] md:z-30">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="border-ink absolute inset-0 flex flex-col overflow-hidden bg-[color-mix(in_oklab,var(--base)_55%,transparent)] md:inset-3 md:rounded-[26px] md:border md:shadow-[inset_0_1px_0_var(--glass-hi),var(--glass-shadow)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,color-mix(in_oklab,var(--cat-v)_14%,transparent),transparent),radial-gradient(50%_60%_at_100%_100%,color-mix(in_oklab,var(--blob2)_18%,transparent),transparent)]"
        />
        {children}
      </div>
    </div>
  );
}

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
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--base)] md:left-[var(--sidebar-w,280px)] md:z-30"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,color-mix(in_oklab,var(--cat-v)_18%,transparent),transparent),radial-gradient(50%_60%_at_100%_100%,color-mix(in_oklab,var(--blob2)_22%,transparent),transparent)]"
      />
      {children}
    </div>
  );
}

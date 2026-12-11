"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/i18n/client";

/**
 * A row that scrolls sideways and says so: the edges fade where more items
 * wait, round arrow buttons appear on that side, and the current item
 * ([aria-current], [aria-pressed] or [aria-selected]) is brought into view on load.
 */
export function ScrollRow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: false, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft > 4,
        end: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
      });
    const current = el.querySelector<HTMLElement>(
      '[aria-current="page"], [aria-pressed="true"], [aria-selected="true"]',
    );
    if (current && current.offsetLeft + current.offsetWidth > el.clientWidth) {
      el.scrollLeft =
        current.offsetLeft - el.clientWidth / 2 + current.offsetWidth / 2;
    }
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const go = (dir: 1 | -1) =>
    ref.current?.scrollBy({
      left: dir * ref.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  const fade = `linear-gradient(90deg, ${edge.start ? "transparent, #000 48px" : "#000"}, ${edge.end ? "#000 calc(100% - 48px), transparent" : "#000"})`;
  const btn =
    "bg-chalk border-ink absolute top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border shadow-[0_6px_16px_-6px_rgba(20,24,50,.45)]";

  return (
    <div className="relative">
      <div
        ref={ref}
        className={`no-scrollbar overflow-x-auto ${className}`}
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        {children}
      </div>
      {edge.start && (
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t.common.scrollBack}
          className={`${btn} left-0`}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
      )}
      {edge.end && (
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t.common.scrollMore}
          className={`${btn} right-0`}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

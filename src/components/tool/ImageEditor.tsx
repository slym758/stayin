"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Download, Maximize, Minus, Plus, Star, X } from "lucide-react";
import { useCatalog, useTool } from "@/components/CatalogProvider";
import { toggleFavorite, useStore } from "@/core/storage";
import { CatTile } from "@/components/ui/CatTile";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { downloadFile, formatBytes } from "@/core/files";
import { Button } from "@/components/ui/Button";
import { NextTools } from "./ResultFiles";

type View = "edit" | "result" | "original" | "compare";
type Size = { w: number; h: number };

const STEPS = [0.1, 0.25, 0.33, 0.5, 0.67, 0.75, 1, 1.5, 2, 3, 4, 6, 8];

/** Object URL plus natural pixel size of an image blob. */
function useImage(file: Blob | undefined) {
  const [state, setState] = useState<{
    file?: Blob;
    url: string;
    size: Size | null;
  }>({ url: "", size: null });
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () =>
      setState({
        file,
        url,
        size: { w: img.naturalWidth, h: img.naturalHeight },
      });
    img.src = url;
    return () => {
      img.onload = null;
      // Keep the old picture until the new one has loaded, then let it go.
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
    };
  }, [file]);
  return file ? state : { url: "", size: null };
}

interface Props {
  toolId: string;
  input: File;
  /** Latest result; kept on screen while a new one is being made. */
  output?: File;
  working: boolean;
  progress: number;
  error?: string;
  compareSizes?: boolean;
  /** Interactive layer from the tool (crop box, redaction boxes). */
  stage?: ReactNode;
  controls: ReactNode;
  onReset: () => void;
}

/**
 * Workspace for single-image tools: a large canvas with zoom, pan and
 * result / original / compare views, the tool's settings on the side and a
 * status line with sizes. Several files at once keep the list layout.
 */
export function ImageEditor({
  toolId,
  input,
  output,
  working,
  progress,
  error,
  compareSizes,
  stage,
  controls,
  onReset,
}: Props) {
  const { t, locale } = useI18n();
  const e = t.editor;
  const meta = useTool(toolId);
  const category = useCatalog().categories.find((c) => c.id === meta.category);
  const isFav = useStore("favorites").includes(toolId);

  // The workspace covers the page, so the page behind it should not scroll.
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, []);
  const before = useImage(input);
  const after = useImage(output);
  const [view, setView] = useState<View>(stage ? "edit" : "result");
  const [zoom, setZoom] = useState<number | "fit">("fit");
  const [box, setBox] = useState<Size>({ w: 0, h: 0 });
  const [split, setSplit] = useState(50);
  const scroller = useRef<HTMLDivElement>(null);

  const resolved: View = view;
  const sameShape =
    before.size &&
    after.size &&
    Math.abs(
      before.size.w / before.size.h / (after.size.w / after.size.h) - 1,
    ) < 0.01;
  const views: View[] = [
    ...(stage ? (["edit"] as const) : []),
    "result",
    "original",
    ...(sameShape ? (["compare"] as const) : []),
  ];
  const current = views.includes(resolved) ? resolved : views[0];
  const shown = current === "original" || !after.url ? before : after;
  const natural = shown.size;
  const fitScale =
    natural && box.w
      ? Math.min(1, (box.w - 48) / natural.w, (box.h - 48) / natural.h)
      : 1;
  const scale = zoom === "fit" ? fitScale : zoom;

  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setBox({ w: el.clientWidth, h: el.clientHeight }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) =>
      setZoom((z) => {
        const now = z === "fit" ? fitScale : z;
        const next =
          dir > 0
            ? STEPS.find((s) => s > now + 0.001)
            : [...STEPS].reverse().find((s) => s < now - 0.001);
        return next ?? now;
      }),
    [fitScale],
  );

  // Ctrl/Cmd + wheel zooms the canvas instead of the page.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onWheel = (ev: WheelEvent) => {
      if (!ev.ctrlKey && !ev.metaKey) return;
      ev.preventDefault();
      step(ev.deltaY < 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [step]);

  // Drag to pan when the image is larger than the canvas.
  const drag = useRef<{ x: number; y: number; l: number; t: number } | null>(
    null,
  );
  const pannable =
    current !== "edit" &&
    current !== "compare" &&
    zoom !== "fit" &&
    natural !== null &&
    natural.w * scale > box.w;

  const w = natural ? Math.round(natural.w * scale) : 0;
  const h = natural ? Math.round(natural.h * scale) : 0;
  const img = "absolute inset-0 size-full select-none";

  const status = [
    before.size && `${before.size.w} × ${before.size.h}`,
    after.size &&
      before.size &&
      (after.size.w !== before.size.w || after.size.h !== before.size.h) &&
      `→ ${after.size.w} × ${after.size.h}`,
  ]
    .filter(Boolean)
    .join(" ");
  const sizeText = output
    ? compareSizes
      ? format(output.size < input.size ? t.result.saved : t.result.larger, {
          before: formatBytes(input.size, locale),
          after: formatBytes(output.size, locale),
          pct: `%${Math.round((1 - output.size / input.size) * 100)}`,
        })
      : formatBytes(output.size, locale)
    : formatBytes(input.size, locale);

  const tool =
    "hover:bg-hover grid size-9 shrink-0 place-items-center rounded-full disabled:opacity-40";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={meta.name}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--base)] md:left-[var(--sidebar-w,280px)] md:z-30"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,color-mix(in_oklab,var(--cat-v)_18%,transparent),transparent),radial-gradient(50%_60%_at_100%_100%,color-mix(in_oklab,var(--blob2)_22%,transparent),transparent)]"
      />

      {/* Top bar */}
      <header className="border-line relative flex flex-wrap items-center gap-2 border-b bg-[color-mix(in_oklab,var(--chalk)_70%,transparent)] px-3 py-2 sm:px-4">
        <CatTile icon={meta.icon} size={16} className="size-9 rounded-[12px]" />
        <div className="min-w-0 leading-tight">
          <p className="text-graphite truncate text-xs">{category?.name}</p>
          <h1 className="truncate text-[15px] font-extrabold tracking-tight">
            {meta.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void toggleFavorite(toolId)}
          aria-pressed={isFav}
          aria-label={isFav ? t.tool.unfavorite : t.tool.favorite}
          title={isFav ? t.tool.unfavorite : t.tool.favorite}
          className={tool}
        >
          <Star
            size={17}
            className={isFav ? "fill-[#f0a000] text-[#f0a000]" : ""}
            aria-hidden="true"
          />
        </button>

        <div
          role="radiogroup"
          aria-label={e.view}
          className="bg-paper border-ink order-last flex w-full justify-center rounded-full border p-0.5 sm:order-none sm:mx-auto sm:w-auto"
        >
          {views.map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={current === v}
              onClick={() => setView(v)}
              className="aria-checked:bg-ink min-h-8 flex-1 rounded-full px-3 text-sm font-semibold aria-checked:text-[var(--paper-solid)] sm:flex-none"
            >
              {e[v]}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <button
            type="button"
            onClick={onReset}
            className="hover:bg-hover hidden min-h-9 rounded-full px-3 text-sm font-semibold sm:block"
          >
            {t.result.reset}
          </button>
          <button
            type="button"
            onClick={onReset}
            aria-label={t.result.reset}
            title={t.result.reset}
            className={`${tool} sm:hidden`}
          >
            <X size={18} aria-hidden="true" />
          </button>
          <Button
            variant="primary"
            className="min-h-9 px-4 text-sm"
            disabled={!output}
            onClick={() => output && downloadFile(output, output.name)}
          >
            <Download size={15} aria-hidden="true" /> {t.result.download}
          </Button>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col md:flex-row">
        {/* Canvas */}
        <div className="relative flex min-h-[42vh] min-w-0 flex-1 flex-col">
          {working && (
            <div
              className="absolute inset-x-0 top-0 z-10 h-1 overflow-hidden"
              aria-live="polite"
            >
              <span className="sr-only">{t.result.working}</span>
              <div
                className="h-full bg-[linear-gradient(90deg,var(--blob2),var(--blob3),var(--blob1))] transition-[width]"
                style={{ width: `${Math.max(8, Math.round(progress * 100))}%` }}
              />
            </div>
          )}
          <div
            ref={scroller}
            role="region"
            aria-label={e.canvas}
            tabIndex={0}
            className={`min-h-0 flex-1 overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-[var(--cat-v)] focus-visible:ring-inset ${pannable ? "cursor-grab active:cursor-grabbing" : ""}`}
            onPointerDown={(ev) => {
              if (!pannable || !scroller.current) return;
              drag.current = {
                x: ev.clientX,
                y: ev.clientY,
                l: scroller.current.scrollLeft,
                t: scroller.current.scrollTop,
              };
              ev.currentTarget.setPointerCapture(ev.pointerId);
            }}
            onPointerMove={(ev) => {
              const d = drag.current;
              if (!d || !scroller.current) return;
              scroller.current.scrollLeft = d.l - (ev.clientX - d.x);
              scroller.current.scrollTop = d.t - (ev.clientY - d.y);
            }}
            onPointerUp={() => (drag.current = null)}
          >
            {current === "edit" ? (
              <div className="grid min-h-full place-items-center p-4 sm:p-8">
                <div className="w-full max-w-[1100px]">{stage}</div>
              </div>
            ) : (
              <div
                className="grid min-h-full min-w-full place-items-center p-6"
                style={{ width: w + 48 > box.w ? w + 48 : undefined }}
              >
                {natural && (
                  <div
                    className="relative overflow-hidden rounded-[14px] bg-[repeating-conic-gradient(#e6e8ef_0_25%,#fff_0_50%)] bg-[length:18px_18px] shadow-[0_30px_70px_-30px_rgba(0,0,0,.6),0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent)]"
                    style={{ width: w, height: h }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                    <img
                      src={shown.url}
                      alt={
                        current === "original"
                          ? t.result.before
                          : t.result.after
                      }
                      className={img}
                      draggable={false}
                    />
                    {current === "compare" && after.url && (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                        <img
                          src={before.url}
                          alt={t.result.before}
                          className={img}
                          draggable={false}
                          style={{ clipPath: `inset(0 0 0 ${split}%)` }}
                        />
                        <div
                          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,.25)]"
                          style={{ left: `${split}%` }}
                          aria-hidden="true"
                        >
                          <span className="cat-tile absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-sm">
                            ⇆
                          </span>
                        </div>
                        <span className="absolute top-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-xs font-semibold text-white">
                          {t.result.after}
                        </span>
                        <span className="absolute top-2 right-2 rounded-full bg-black/55 px-2.5 py-0.5 text-xs font-semibold text-white">
                          {t.result.before}
                        </span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={split}
                          onChange={(ev) =>
                            setSplit(Number(ev.currentTarget.value))
                          }
                          aria-label={t.result.compare}
                          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
                        />
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Floating zoom control */}
          {current !== "edit" && (
            <div
              role="group"
              aria-label={e.zoom}
              className="glass absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full p-1"
            >
              <button
                type="button"
                className={tool}
                onClick={() => step(-1)}
                aria-label={e.zoomOut}
                title={e.zoomOut}
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(zoom === 1 ? "fit" : 1)}
                title={zoom === 1 ? e.fit : e.actual}
                className="hover:bg-hover min-h-9 min-w-14 rounded-full px-2 text-sm font-semibold tabular-nums"
              >
                %{Math.round(scale * 100)}
              </button>
              <button
                type="button"
                className={tool}
                onClick={() => step(1)}
                aria-label={e.zoomIn}
                title={e.zoomIn}
              >
                <Plus size={16} aria-hidden="true" />
              </button>
              <span className="bg-line mx-1 h-5 w-px" aria-hidden="true" />
              <button
                type="button"
                className={`${tool} ${zoom === "fit" ? "bg-hover" : ""}`}
                onClick={() => setZoom("fit")}
                aria-label={e.fit}
                title={e.fit}
                aria-pressed={zoom === "fit"}
              >
                <Maximize size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="bg-chalk text-danger absolute inset-x-4 top-4 rounded-[16px] border border-current p-3 text-sm font-medium"
            >
              {error}
            </p>
          )}
        </div>

        {/* Settings */}
        <aside
          aria-label={e.settings}
          className="border-line relative max-h-[46vh] shrink-0 overflow-y-auto border-t bg-[color-mix(in_oklab,var(--chalk)_70%,transparent)] md:max-h-none md:w-[330px] md:border-t-0 md:border-l"
        >
          <div className="space-y-5 p-4">
            <h2 className="text-graphite text-xs font-semibold">
              {e.settings}
            </h2>
            {controls}
            {output && (
              <div className="border-line space-y-2 border-t pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <NextTools toolId={toolId} outputs={[output]} />
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Status line */}
      <footer className="border-line text-graphite relative flex flex-wrap items-center gap-x-4 gap-y-1 border-t bg-[color-mix(in_oklab,var(--chalk)_70%,transparent)] px-4 py-1.5 text-xs">
        <span className="text-ink max-w-[40ch] truncate font-mono">
          {output?.name ?? input.name}
        </span>
        {status && <span className="tabular-nums">{status}</span>}
        <span className="tabular-nums">{sizeText}</span>
        {current !== "edit" && (
          <span className="hidden tabular-nums sm:inline">
            %{Math.round(scale * 100)}
          </span>
        )}
        <span className="ml-auto hidden lg:inline">{e.hint}</span>
        <span className="text-ok hidden items-center gap-1.5 font-medium md:flex">
          <span className="bg-ok size-1.5 rounded-full" aria-hidden="true" />
          {t.tool.runsLocally}
        </span>
      </footer>
    </div>
  );
}

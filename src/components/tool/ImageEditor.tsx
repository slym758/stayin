"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Download, Maximize, Minus, Plus } from "lucide-react";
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
  const before = useImage(input);
  const after = useImage(output);
  const [view, setView] = useState<View>(stage ? "edit" : "result");
  const [zoom, setZoom] = useState<number | "fit">("fit");
  const [box, setBox] = useState<Size>({ w: 0, h: 0 });
  const [split, setSplit] = useState(50);
  const scroller = useRef<HTMLDivElement>(null);

  const shown = view === "original" || !after.url ? before : after;
  const natural = shown.size;
  const fitScale =
    natural && box.w
      ? Math.min(1, (box.w - 48) / natural.w, (box.h - 48) / natural.h)
      : 1;
  const scale = zoom === "fit" ? fitScale : zoom;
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
  const current = views.includes(view) ? view : views[0];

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
    "hover:bg-hover grid size-9 place-items-center rounded-full disabled:opacity-40";

  return (
    <div className="space-y-4">
      <div className="glass grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[28px] lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="border-line flex min-w-0 flex-col lg:border-r">
          {/* Toolbar */}
          <div className="border-line flex flex-wrap items-center gap-2 border-b px-3 py-2.5">
            <div
              role="radiogroup"
              aria-label={e.view}
              className="bg-paper border-ink flex rounded-full border p-0.5"
            >
              {views.map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={current === v}
                  onClick={() => setView(v)}
                  className="aria-checked:bg-ink min-h-8 rounded-full px-3 text-sm font-semibold aria-checked:text-[var(--paper-solid)]"
                >
                  {e[v]}
                </button>
              ))}
            </div>
            <div
              className="ml-auto flex items-center gap-0.5"
              role="group"
              aria-label={e.zoom}
            >
              <button
                type="button"
                className={tool}
                onClick={() => step(-1)}
                aria-label={e.zoomOut}
                title={e.zoomOut}
                disabled={current === "edit"}
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(zoom === 1 ? "fit" : 1)}
                title={zoom === 1 ? e.fit : e.actual}
                disabled={current === "edit"}
                className="hover:bg-hover min-h-9 min-w-14 rounded-full px-2 text-sm font-semibold tabular-nums disabled:opacity-40"
              >
                %{Math.round(scale * 100)}
              </button>
              <button
                type="button"
                className={tool}
                onClick={() => step(1)}
                aria-label={e.zoomIn}
                title={e.zoomIn}
                disabled={current === "edit"}
              >
                <Plus size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`${tool} ${zoom === "fit" ? "bg-hover" : ""}`}
                onClick={() => setZoom("fit")}
                aria-label={e.fit}
                title={e.fit}
                aria-pressed={zoom === "fit"}
                disabled={current === "edit"}
              >
                <Maximize size={15} aria-hidden="true" />
              </button>
            </div>
            <Button
              variant="primary"
              className="min-h-9 px-4 text-sm"
              disabled={!output}
              onClick={() => output && downloadFile(output, output.name)}
            >
              <Download size={15} aria-hidden="true" /> {t.result.download}
            </Button>
          </div>

          {/* Canvas */}
          <div className="relative">
            {working && (
              <div
                className="absolute inset-x-0 top-0 z-10 h-1 overflow-hidden"
                aria-live="polite"
              >
                <span className="sr-only">{t.result.working}</span>
                <div
                  className="h-full bg-[linear-gradient(90deg,var(--blob2),var(--blob3),var(--blob1))] transition-[width]"
                  style={{
                    width: `${Math.max(8, Math.round(progress * 100))}%`,
                  }}
                />
              </div>
            )}
            <div
              ref={scroller}
              role="region"
              aria-label={e.canvas}
              tabIndex={0}
              className={`h-[clamp(280px,80vw,56vh)] overflow-auto bg-[repeating-conic-gradient(color-mix(in_oklab,var(--ink)_7%,transparent)_0_25%,transparent_0_50%)] bg-[length:18px_18px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--cat-v)] focus-visible:ring-inset lg:h-[clamp(460px,calc(100dvh-250px),880px)] ${pannable ? "cursor-grab active:cursor-grabbing" : ""}`}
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
                <div className="grid min-h-full place-items-center p-4 sm:p-6">
                  <div className="w-full max-w-[min(100%,1100px)]">{stage}</div>
                </div>
              ) : (
                <div
                  className="grid min-h-full min-w-full place-items-center p-6"
                  style={{ width: w + 48 > box.w ? w + 48 : undefined }}
                >
                  {natural && (
                    <div
                      className="relative shadow-[0_18px_50px_-18px_rgba(0,0,0,.55)]"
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
            {error && (
              <p
                role="alert"
                className="bg-chalk text-danger absolute inset-x-4 bottom-4 rounded-[16px] border border-current p-3 text-sm font-medium"
              >
                {error}
              </p>
            )}
          </div>

          {/* Status line */}
          <div className="border-line text-graphite flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-2 text-xs">
            <span className="text-ink max-w-[40ch] truncate font-mono">
              {output?.name ?? input.name}
            </span>
            {status && <span className="tabular-nums">{status}</span>}
            <span className="tabular-nums">{sizeText}</span>
            <span className="ml-auto hidden md:inline">{e.hint}</span>
          </div>
        </div>

        {/* Settings */}
        <aside aria-label={e.settings} className="relative">
          <div className="space-y-5 p-4 lg:absolute lg:inset-0 lg:overflow-y-auto">
            {controls}
            <Button className="w-full" onClick={onReset}>
              {t.result.reset}
            </Button>
          </div>
        </aside>
      </div>
      {output && (
        <div className="flex flex-wrap items-center gap-2">
          <NextTools toolId={toolId} outputs={[output]} />
        </div>
      )}
    </div>
  );
}

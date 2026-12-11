"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Download, Star, X } from "lucide-react";
import { useCatalog, useTool } from "@/components/CatalogProvider";
import { toggleFavorite, useStore } from "@/core/storage";
import { CatTile } from "@/components/ui/CatTile";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { downloadFile, formatBytes } from "@/core/files";
import { Button } from "@/components/ui/Button";
import { CanvasView } from "@/canvas/react/CanvasView";
import { ZoomControl } from "@/canvas/react/Toolbar";
import { useCanvasEditor, useEditorState } from "@/canvas/react/hooks";
import { sizeOf } from "@/canvas/assets";
import { FullPage } from "./FullPage";
import { NextTools } from "./ResultFiles";

type View = "edit" | "result" | "original" | "compare";
type Size = { w: number; h: number };

/** Pixel size of an image blob, reusing the viewer's decode when there is one. */
function useImageSize(file: Blob | undefined) {
  const [size, setSize] = useState<{ file: Blob; size: Size } | null>(null);
  useEffect(() => {
    if (!file) return;
    let live = true;
    // Let the viewer start its decode first, then share it.
    const timer = setTimeout(() => {
      sizeOf(file)
        .then((s) => live && setSize({ file, size: s }))
        .catch(() => {});
    });
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [file]);
  return file && size?.file === file ? size.size : null;
}

interface Props {
  toolId: string;
  input: File;
  /** Latest result; kept on screen while a new one is being made. */
  output?: File;
  /** Newest drawn pixels, ahead of `output` while it is being encoded. */
  frame?: ImageBitmap | null;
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
 * Full-page workspace for single-image tools. The preview runs on the shared
 * canvas engine (src/canvas) in view mode: drag anywhere to move the picture,
 * wheel or pinch to zoom, double-click to fit. Result / original / compare
 * views, the tool's settings on the side, sizes in the status line.
 */
export function ImageEditor({
  toolId,
  input,
  output,
  frame,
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
  const viewer = useCanvasEditor(undefined, { readOnly: true });
  const cam = useEditorState(viewer);
  const [view, setView] = useState<View>(stage ? "edit" : "result");
  const before = useImageSize(input);
  // While a new result is being encoded the drawn frame is already on screen.
  const showFrame = !!frame && (working || !output);
  const outputSize = useImageSize(output);
  const after = showFrame ? { w: frame.width, h: frame.height } : outputSize;

  const sameShape =
    !!before &&
    !!after &&
    Math.abs(before.w / before.h / (after.w / after.h) - 1) < 0.01;
  const views: View[] = [
    ...(stage ? (["edit"] as const) : []),
    "result",
    "original",
    ...(sameShape ? (["compare"] as const) : []),
  ];
  const current = views.includes(view) ? view : views[0];
  const shown =
    current === "original" ? input : showFrame ? frame : (output ?? input);

  useEffect(() => {
    if (current === "edit") return;
    void viewer.showImage(shown);
  }, [viewer, shown, current]);

  useEffect(() => {
    void viewer.setCompare(
      current === "compare" ? input : null,
      viewer.getState().compare ?? 0.5,
    );
  }, [viewer, current, input]);

  const status = [
    before && `${before.w} × ${before.h}`,
    after &&
      before &&
      (after.w !== before.w || after.h !== before.h) &&
      `→ ${after.w} × ${after.h}`,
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
  const bar =
    "border-line bg-[color-mix(in_oklab,var(--chalk)_70%,transparent)]";

  return (
    <FullPage label={meta.name}>
      <header
        className={`${bar} relative flex flex-wrap items-center gap-2 border-b px-3 py-2 sm:px-4`}
      >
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
            disabled={!output || working}
            onClick={() => output && downloadFile(output, output.name)}
          >
            <Download size={15} aria-hidden="true" /> {t.result.download}
          </Button>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col md:flex-row">
        <div className="relative min-h-[42vh] min-w-0 flex-1">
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
          {current === "edit" ? (
            <div className="absolute inset-0 overflow-auto">
              <div className="grid min-h-full place-items-center p-4 sm:p-8">
                <div className="w-full max-w-[1100px]">{stage}</div>
              </div>
            </div>
          ) : (
            <>
              <CanvasView editor={viewer} className="absolute inset-0" />
              <ZoomControl
                editor={viewer}
                className="absolute bottom-4 left-1/2 -translate-x-1/2"
              />
            </>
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

        <aside
          aria-label={e.settings}
          className={`${bar} relative max-h-[46vh] shrink-0 overflow-y-auto border-t md:max-h-none md:w-[330px] md:border-t-0 md:border-l`}
        >
          <div className="space-y-5 p-4">
            <h2 className="text-graphite text-xs font-semibold">
              {e.settings}
            </h2>
            {controls}
            {output && (
              <div className="border-line flex flex-wrap items-center gap-2 border-t pt-4">
                <NextTools toolId={toolId} outputs={[output]} />
              </div>
            )}
          </div>
        </aside>
      </div>

      <footer
        className={`${bar} text-graphite relative flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-1.5 text-xs`}
      >
        <span className="text-ink max-w-[40ch] truncate font-mono">
          {output?.name ?? input.name}
        </span>
        {status && <span className="tabular-nums">{status}</span>}
        <span className="tabular-nums">{sizeText}</span>
        {current !== "edit" && (
          <span className="hidden tabular-nums sm:inline">
            %{Math.round(cam.camera.zoom * 100)}
          </span>
        )}
        <span className="ml-auto hidden lg:inline">{e.hint}</span>
        <span className="text-ok hidden items-center gap-1.5 font-medium md:flex">
          <span className="bg-ok size-1.5 rounded-full" aria-hidden="true" />
          {t.tool.runsLocally}
        </span>
      </footer>
    </FullPage>
  );
}

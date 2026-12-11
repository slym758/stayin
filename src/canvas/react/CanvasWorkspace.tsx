"use client";

import { useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import type { Editor } from "../editor";
import { CanvasView } from "./CanvasView";
import { useEditorState } from "./hooks";
import { Inspector } from "./Inspector";
import { LayersPanel } from "./LayersPanel";
import { Toolbar, UndoRedo, ZoomControl } from "./Toolbar";

/**
 * A complete editor screen: tool rail, canvas with zoom, properties and
 * layers on the right, status line at the bottom. `title` and `actions`
 * fill the top bar; `side` adds tool-specific settings above the properties.
 */
export function CanvasWorkspace({
  editor,
  title,
  actions,
  side,
  status,
  className = "",
}: {
  editor: Editor;
  title?: ReactNode;
  actions?: ReactNode;
  side?: ReactNode;
  status?: ReactNode;
  className?: string;
}) {
  const { t } = useI18n();
  const s = useEditorState(editor);
  const [tab, setTab] = useState<"props" | "layers">("props");
  const bar =
    "border-line bg-[color-mix(in_oklab,var(--chalk)_72%,transparent)]";

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <header
        className={`${bar} relative flex flex-wrap items-center gap-2 border-b px-3 py-2 sm:px-4`}
      >
        <div className="flex min-w-0 items-center gap-2">{title}</div>
        <UndoRedo editor={editor} />
        <div className="ml-auto flex items-center gap-1.5">{actions}</div>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col md:flex-row">
        <Toolbar
          editor={editor}
          className={`${bar} no-scrollbar overflow-x-auto border-b px-2 py-1.5 md:flex-col md:overflow-visible md:border-r md:border-b-0 md:px-1.5 md:py-2`}
        />
        <div className="relative min-h-[44vh] min-w-0 flex-1">
          <CanvasView editor={editor} className="absolute inset-0" />
          <ZoomControl
            editor={editor}
            className="absolute bottom-4 left-1/2 -translate-x-1/2"
          />
        </div>
        <aside
          className={`${bar} flex max-h-[46vh] shrink-0 flex-col border-t md:max-h-none md:w-[320px] md:border-t-0 md:border-l`}
        >
          <div
            role="tablist"
            aria-label={t.canvas.label}
            className="border-line flex gap-1 border-b p-2"
          >
            {(["props", "layers"] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className="aria-selected:bg-ink min-h-9 flex-1 rounded-full text-sm font-semibold aria-selected:text-[var(--paper-solid)]"
              >
                {k === "props"
                  ? t.canvas.properties
                  : `${t.canvas.layers} · ${s.doc.nodes.length}`}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="min-h-0 flex-1 overflow-y-auto">
            {tab === "props" ? (
              <>
                {side}
                <Inspector editor={editor} />
              </>
            ) : (
              <div className="p-3">
                <LayersPanel editor={editor} />
              </div>
            )}
          </div>
        </aside>
      </div>

      <footer
        className={`${bar} text-graphite flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-1.5 text-xs`}
      >
        <span className="tabular-nums">
          {t.canvas.artboard}: {s.doc.width} × {s.doc.height}
        </span>
        <span className="tabular-nums">%{Math.round(s.camera.zoom * 100)}</span>
        {status}
        <span className="text-ok ml-auto hidden items-center gap-1.5 font-medium md:flex">
          <span className="bg-ok size-1.5 rounded-full" aria-hidden="true" />
          {t.tool.runsLocally}
        </span>
      </footer>
    </div>
  );
}

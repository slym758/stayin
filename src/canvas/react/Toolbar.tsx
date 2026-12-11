"use client";

import { useRef } from "react";
import {
  ArrowUpRight,
  Circle,
  Hand,
  ImagePlus,
  Maximize,
  Minus,
  MousePointer2,
  PenLine,
  Plus,
  Redo2,
  Slash,
  Square,
  Type,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/i18n/client";
import type { Editor } from "../editor";
import type { Tool } from "../types";
import { useEditorState } from "./hooks";

const TOOLS: [Tool, LucideIcon, string][] = [
  ["select", MousePointer2, "V"],
  ["hand", Hand, "H"],
  ["text", Type, "T"],
  ["rect", Square, "R"],
  ["ellipse", Circle, "O"],
  ["line", Slash, "L"],
  ["arrow", ArrowUpRight, "A"],
  ["draw", PenLine, "P"],
];

export const iconButton =
  "hover:bg-hover grid size-10 shrink-0 place-items-center rounded-[14px] text-ink disabled:opacity-35 aria-pressed:bg-ink aria-pressed:text-[var(--paper-solid)]";

/** Tool rail: vertical on wide screens, a row on phones. */
export function Toolbar({
  editor,
  className = "",
}: {
  editor: Editor;
  className?: string;
}) {
  const { t } = useI18n();
  const s = useEditorState(editor);
  const file = useRef<HTMLInputElement>(null);
  return (
    <div
      role="toolbar"
      aria-label={t.canvas.label}
      className={`flex items-center gap-1 ${className}`}
    >
      {TOOLS.map(([tool, Icon, key]) => (
        <button
          key={tool}
          type="button"
          aria-pressed={s.tool === tool}
          aria-label={`${t.canvas.tools[tool]} (${key})`}
          title={`${t.canvas.tools[tool]} (${key})`}
          onClick={() => editor.setTool(tool)}
          className={iconButton}
        >
          <Icon size={18} aria-hidden="true" />
        </button>
      ))}
      <span className="bg-line m-1 size-px self-stretch" aria-hidden="true" />
      <button
        type="button"
        aria-label={t.canvas.addImage}
        title={t.canvas.addImage}
        onClick={() => file.current?.click()}
        className={iconButton}
      >
        <ImagePlus size={18} aria-hidden="true" />
      </button>
      <input
        ref={file}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          for (const f of e.currentTarget.files ?? []) void editor.addImage(f);
          e.currentTarget.value = "";
        }}
      />
    </div>
  );
}

export function UndoRedo({ editor }: { editor: Editor }) {
  const { t } = useI18n();
  const s = useEditorState(editor);
  return (
    <div className="flex items-center">
      <button
        type="button"
        disabled={!s.canUndo}
        onClick={editor.undo}
        aria-label={`${t.canvas.undo} (Ctrl+Z)`}
        title={`${t.canvas.undo} (Ctrl+Z)`}
        className={iconButton}
      >
        <Undo2 size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        disabled={!s.canRedo}
        onClick={editor.redo}
        aria-label={`${t.canvas.redo} (Ctrl+Y)`}
        title={`${t.canvas.redo} (Ctrl+Y)`}
        className={iconButton}
      >
        <Redo2 size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

/** Floating zoom pill: out, percentage (toggles 100% / fit), in, fit. */
export function ZoomControl({
  editor,
  className = "",
}: {
  editor: Editor;
  className?: string;
}) {
  const { t } = useI18n();
  const s = useEditorState(editor);
  const pct = Math.round(s.camera.zoom * 100);
  const small = "hover:bg-hover grid size-9 place-items-center rounded-full";
  return (
    <div
      role="group"
      aria-label={t.canvas.zoom}
      className={`glass flex items-center gap-0.5 rounded-full p-1 ${className}`}
    >
      <button
        type="button"
        className={small}
        onClick={editor.zoomOut}
        aria-label={t.canvas.zoomOut}
        title={t.canvas.zoomOut}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() =>
          Math.abs(s.camera.zoom - 1) < 0.001
            ? editor.fit()
            : editor.actualSize()
        }
        title={
          Math.abs(s.camera.zoom - 1) < 0.001 ? t.canvas.fit : t.canvas.actual
        }
        className="hover:bg-hover min-h-9 min-w-15 rounded-full px-2 text-sm font-semibold tabular-nums"
      >
        %{pct}
      </button>
      <button
        type="button"
        className={small}
        onClick={editor.zoomIn}
        aria-label={t.canvas.zoomIn}
        title={t.canvas.zoomIn}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
      <span className="bg-line mx-1 h-5 w-px" aria-hidden="true" />
      <button
        type="button"
        className={`${small} ${s.fitted ? "bg-hover" : ""}`}
        aria-pressed={s.fitted}
        onClick={editor.fit}
        aria-label={t.canvas.fit}
        title={t.canvas.fit}
      >
        <Maximize size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

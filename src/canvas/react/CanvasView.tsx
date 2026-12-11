"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import type { Editor } from "../editor";
import { findNode } from "../scene";
import { FONT_STACKS } from "../text";
import type { TextNode } from "../types";
import { useEditorState } from "./hooks";

/**
 * The live canvas. Fills its parent; handles dropped image files and shows
 * the text field while a text layer is being typed into.
 */
export function CanvasView({
  editor,
  className = "",
  onDropFiles,
}: {
  editor: Editor;
  className?: string;
  onDropFiles?: (files: File[]) => void;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLCanvasElement>(null);
  const [dragging, setDragging] = useState(false);

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // Selection colour follows the page's category colour.
    const accent = getComputedStyle(canvas).getPropertyValue("--cat-v").trim();
    if (/^#[0-9a-f]{6}$/i.test(accent)) editor.setAccent(accent);
    editor.attach(canvas);
    return () => editor.detach();
  }, [editor]);

  const drop = (files: FileList | null) => {
    const list = [...(files ?? [])].filter((f) => f.type.startsWith("image/"));
    if (!list.length) return;
    if (onDropFiles) onDropFiles(list);
    else for (const f of list) void editor.addImage(f);
  };

  return (
    <div
      className={`overflow-hidden ${/\b(absolute|fixed|relative|sticky)\b/.test(className) ? "" : "relative"} ${className}`}
      onDragOver={(e) => {
        if (editor.options.readOnly || !e.dataTransfer.types.includes("Files"))
          return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        if (editor.options.readOnly) return;
        e.preventDefault();
        setDragging(false);
        drop(e.dataTransfer.files);
      }}
    >
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label={t.canvas.label}
        className="absolute inset-0 size-full outline-none focus-visible:ring-1 focus-visible:ring-[color-mix(in_oklab,var(--cat-v)_55%,transparent)] focus-visible:ring-inset"
      />
      <TextOverlay editor={editor} />
      {dragging && (
        <div className="pointer-events-none absolute inset-3 grid place-items-center rounded-[20px] border-2 border-dashed border-[var(--cat-v)] bg-[color-mix(in_oklab,var(--cat-v)_12%,transparent)] text-lg font-bold">
          {t.canvas.drop}
        </div>
      )}
    </div>
  );
}

/** A textarea laid exactly over the text layer being edited, so typing feels in place. */
function TextOverlay({ editor }: { editor: Editor }) {
  const { t } = useI18n();
  const state = useEditorState(editor);
  const area = useRef<HTMLTextAreaElement>(null);
  const node = state.editing
    ? (findNode(state.doc, state.editing) as TextNode | undefined)
    : undefined;

  useEffect(() => {
    if (!node) return;
    const el = area.current;
    if (!el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
    // Only when a new node starts editing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node?.id]);

  if (!node) return null;
  const cam = state.camera;
  const pad = node.background?.padding ?? 0;
  return (
    <textarea
      ref={area}
      aria-label={t.canvas.editText}
      value={node.text}
      spellCheck={false}
      onChange={(e) => editor.setText(node.id, e.currentTarget.value)}
      onBlur={editor.finishEditing}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (
          e.key === "Escape" ||
          (e.key === "Enter" && (e.ctrlKey || e.metaKey))
        ) {
          e.preventDefault();
          editor.finishEditing();
          editor.focus();
        }
      }}
      className="absolute m-0 resize-none overflow-hidden border-0 bg-transparent p-0 whitespace-pre-wrap outline-none"
      style={{
        left: cam.x + node.x * cam.zoom,
        top: cam.y + node.y * cam.zoom,
        width: Math.max(node.w, node.size) * cam.zoom + 2,
        height: node.h * cam.zoom + node.size * cam.zoom,
        transform: `rotate(${node.rotation}rad)`,
        transformOrigin: `${(node.w * cam.zoom) / 2}px ${(node.h * cam.zoom) / 2}px`,
        font: `${node.italic ? "italic " : ""}${node.weight} ${node.size * cam.zoom}px ${FONT_STACKS[node.font]}`,
        lineHeight: node.lineHeight,
        letterSpacing: `${node.letterSpacing * cam.zoom}px`,
        textAlign: node.align,
        color: node.fill,
        caretColor: node.fill,
        opacity: node.opacity,
        textShadow: node.stroke
          ? `0 0 ${Math.max(1, node.stroke.width * cam.zoom)}px ${node.stroke.color}`
          : undefined,
        background: node.background ? node.background.color : undefined,
        boxShadow: node.background
          ? `0 0 0 ${pad * cam.zoom}px ${node.background.color}`
          : undefined,
        borderRadius: node.background
          ? node.background.radius * cam.zoom
          : undefined,
      }}
    />
  );
}

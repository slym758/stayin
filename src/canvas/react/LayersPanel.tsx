"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Circle,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lock,
  PenLine,
  Slash,
  Square,
  Type,
  Unlock,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/i18n/client";
import type { Editor } from "../editor";
import type { NodeType } from "../types";
import { useEditorState } from "./hooks";

const ICONS: Record<NodeType, LucideIcon> = {
  image: ImageIcon,
  text: Type,
  rect: Square,
  ellipse: Circle,
  line: Slash,
  arrow: ArrowUpRight,
  draw: PenLine,
};

/** Layer list, top layer first. Click selects (Shift / Ctrl adds), drag reorders, double-click renames. */
export function LayersPanel({ editor }: { editor: Editor }) {
  const { t } = useI18n();
  const s = useEditorState(editor);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const nodes = [...s.doc.nodes].reverse();
  if (!nodes.length)
    return <p className="text-graphite p-1 text-sm">{t.canvas.noLayers}</p>;
  const icon =
    "hover:bg-hover grid size-8 shrink-0 place-items-center rounded-full";

  return (
    <ul className="space-y-1" aria-label={t.canvas.layers}>
      {nodes.map((n) => {
        const Icon = ICONS[n.type];
        const selected = s.selection.includes(n.id);
        return (
          <li
            key={n.id}
            draggable={renaming !== n.id}
            onDragStart={(e) => {
              setDragId(n.id);
              e.dataTransfer.effectAllowed = "move";
            }}
            onDragOver={(e) => dragId && e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (dragId && dragId !== n.id)
                editor.moveLayer(
                  dragId,
                  s.doc.nodes.findIndex((x) => x.id === n.id),
                );
              setDragId(null);
            }}
            className={`flex min-h-11 items-center gap-2 rounded-[14px] border pr-1 pl-2 ${selected ? "border-[color-mix(in_oklab,var(--cat-v)_60%,transparent)] bg-[color-mix(in_oklab,var(--cat-v)_14%,transparent)]" : "hover:bg-hover border-transparent"} ${n.visible ? "" : "opacity-55"}`}
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-[9px] bg-[color-mix(in_oklab,var(--ink)_8%,transparent)]">
              <Icon size={14} aria-hidden="true" />
            </span>
            {renaming === n.id ? (
              <input
                autoFocus
                defaultValue={n.name}
                aria-label={n.name}
                onBlur={(e) => {
                  editor.updateNode(n.id, {
                    name: e.currentTarget.value.trim() || n.name,
                  });
                  setRenaming(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") e.currentTarget.blur();
                  if (e.key === "Escape") setRenaming(null);
                }}
                className="bg-paper border-ink min-w-0 flex-1 rounded-[8px] border px-2 py-1 text-sm"
              />
            ) : (
              <button
                type="button"
                aria-pressed={selected}
                onClick={(e) =>
                  editor.select(
                    e.shiftKey || e.ctrlKey || e.metaKey
                      ? selected
                        ? s.selection.filter((id) => id !== n.id)
                        : [...s.selection, n.id]
                      : [n.id],
                  )
                }
                onDoubleClick={() => setRenaming(n.id)}
                className="min-w-0 flex-1 truncate py-2 text-left text-sm font-medium"
                title={t.canvas.types[n.type]}
              >
                {n.name}
              </button>
            )}
            <button
              type="button"
              className={icon}
              onClick={() => editor.updateNode(n.id, { visible: !n.visible })}
              aria-label={n.visible ? t.canvas.hide : t.canvas.show}
              title={n.visible ? t.canvas.hide : t.canvas.show}
            >
              {n.visible ? (
                <Eye size={15} aria-hidden="true" />
              ) : (
                <EyeOff size={15} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className={icon}
              onClick={() => editor.updateNode(n.id, { locked: !n.locked })}
              aria-label={n.locked ? t.canvas.unlock : t.canvas.lock}
              title={n.locked ? t.canvas.unlock : t.canvas.lock}
            >
              {n.locked ? (
                <Lock size={15} aria-hidden="true" />
              ) : (
                <Unlock size={15} className="opacity-40" aria-hidden="true" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

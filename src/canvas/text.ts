/** Text layout for text nodes: font strings, wrapping and measured height. */

import type { FontFamily, TextNode } from "./types";

export const FONT_STACKS: Record<FontFamily, string> = {
  sans: "Inter, ui-sans-serif, system-ui, 'Segoe UI', Roboto, Arial, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "ui-monospace, 'Cascadia Mono', Consolas, 'Courier New', monospace",
  display: "Impact, Anton, 'Arial Black', sans-serif",
  hand: "'Segoe Print', 'Bradley Hand', 'Comic Sans MS', cursive",
};

export function fontString(
  n: Pick<TextNode, "font" | "size" | "weight" | "italic">,
) {
  return `${n.italic ? "italic " : ""}${n.weight} ${Math.max(1, n.size)}px ${FONT_STACKS[n.font]}`;
}

export type Measure = (text: string) => number;

/** Greedy word wrap within `max` px. Explicit line breaks are kept; over-long words are split. */
export function wrapText(
  measure: Measure,
  text: string,
  max: number,
): string[] {
  const out: string[] = [];
  for (const para of text.split(/\r?\n/)) {
    if (!para.trim()) {
      out.push("");
      continue;
    }
    let line = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (measure(next) <= max) {
        line = next;
        continue;
      }
      if (line) out.push(line);
      if (measure(word) <= max) {
        line = word;
        continue;
      }
      // A word wider than the line is cut into pieces.
      let piece = "";
      for (const ch of word) {
        if (piece && measure(piece + ch) > max) {
          out.push(piece);
          piece = ch;
        } else piece += ch;
      }
      line = piece;
    }
    out.push(line);
  }
  return out;
}

export interface TextLayout {
  lines: { text: string; width: number }[];
  lineHeight: number;
  height: number;
}

/** Lays text out inside the node's width. `measure` must already use the node's font. */
export function layoutText(
  measure: Measure,
  n: Pick<TextNode, "text" | "size" | "lineHeight" | "w" | "letterSpacing">,
): TextLayout {
  const spacing = (s: string) =>
    measure(s) + Math.max(0, [...s].length - 1) * n.letterSpacing;
  const lines = wrapText(spacing, n.text, Math.max(1, n.w)).map((t) => ({
    text: t,
    width: spacing(t),
  }));
  const lineHeight = n.size * n.lineHeight;
  return {
    lines,
    lineHeight,
    height: Math.max(lineHeight, lines.length * lineHeight),
  };
}

let shared:
  CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null = null;

/** A measuring context for the browser; null on the server and in tests. */
export function measureContext() {
  if (shared) return shared;
  if (typeof OffscreenCanvas !== "undefined")
    shared = new OffscreenCanvas(1, 1).getContext("2d");
  else if (typeof document !== "undefined")
    shared = document.createElement("canvas").getContext("2d");
  return shared;
}

/** Measured layout for a node, or a rough estimate where no canvas exists. */
export function measureNode(n: TextNode): TextLayout {
  const g = measureContext();
  if (!g) return layoutText((s) => s.length * n.size * 0.55, n);
  g.font = fontString(n);
  return layoutText((s) => g.measureText(s).width, n);
}

/** Width of the longest line with no wrapping: used for new text boxes. */
export function naturalWidth(n: TextNode): number {
  const g = measureContext();
  const measure = g
    ? ((g.font = fontString(n)), (s: string) => g.measureText(s).width)
    : (s: string) => s.length * n.size * 0.55;
  return Math.max(
    ...n.text
      .split(/\r?\n/)
      .map(
        (l) => measure(l) + Math.max(0, [...l].length - 1) * n.letterSpacing,
      ),
    n.size,
  );
}

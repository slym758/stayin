import type { Ctx2D } from "./compose";

export type FontKey = "sans" | "serif" | "mono" | "impact" | "hand";
export const FONTS: Record<FontKey, string> = {
  sans: "Inter, ui-sans-serif, system-ui, 'Segoe UI', Roboto, Arial, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "ui-monospace, Consolas, 'Courier New', monospace",
  impact: "Impact, Anton, 'Arial Black', sans-serif",
  hand: "'Comic Sans MS', 'Segoe Print', 'Bradley Hand', cursive",
};

export type TextEffect = "none" | "shadow" | "outline" | "box";

export interface TextStyle {
  font: FontKey;
  /** Font size in pixels. */
  size: number;
  color: string;
  bold: boolean;
  effect: TextEffect;
  /** Outline / box / shadow colour. */
  accent: string;
  align: CanvasTextAlign;
  lineHeight?: number;
}

export function applyFont(g: Ctx2D, s: TextStyle) {
  g.font = `${s.bold ? "700" : "400"} ${Math.max(1, Math.round(s.size))}px ${FONTS[s.font]}`;
}

/** Greedy word wrap; explicit line breaks are kept and over-long words are split. */
export function wrap(measure: (t: string) => number, text: string, max: number): string[] {
  const out: string[] = [];
  for (const para of text.split(/\r?\n/)) {
    let line = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (measure(next) <= max || !line) {
        line = next;
        // A single word wider than the line is cut into pieces.
        while (measure(line) > max && line.length > 1) {
          let cut = line.length - 1;
          while (cut > 1 && measure(line.slice(0, cut)) > max) cut--;
          out.push(line.slice(0, cut));
          line = line.slice(cut);
        }
      } else {
        out.push(line);
        line = word;
      }
    }
    out.push(line);
  }
  return out;
}

export interface Block {
  lines: string[];
  width: number;
  height: number;
  lineH: number;
}

export function layout(g: Ctx2D, text: string, s: TextStyle, maxWidth: number): Block {
  applyFont(g, s);
  const lines = wrap((t) => g.measureText(t).width, text, maxWidth);
  const lineH = s.size * (s.lineHeight ?? 1.2);
  return { lines, lineH, width: Math.max(0, ...lines.map((l) => g.measureText(l).width)), height: lines.length * lineH };
}

/** Draw a laid-out block whose top-left corner is (x, y); lines align inside the block's width. */
export function drawBlock(g: Ctx2D, b: Block, x: number, y: number, s: TextStyle) {
  applyFont(g, s);
  g.textBaseline = "middle";
  g.textAlign = s.align;
  const ax = s.align === "center" ? x + b.width / 2 : s.align === "right" ? x + b.width : x;
  if (s.effect === "box") {
    const pad = s.size * 0.35;
    g.fillStyle = s.accent;
    g.beginPath();
    g.roundRect(x - pad, y - pad * 0.6, b.width + pad * 2, b.height + pad * 1.2, pad * 0.6);
    g.fill();
  }
  b.lines.forEach((line, i) => {
    const ly = y + b.lineH * (i + 0.5);
    g.save();
    if (s.effect === "shadow") {
      g.shadowColor = s.accent;
      g.shadowBlur = s.size * 0.25;
      g.shadowOffsetY = s.size * 0.06;
    }
    if (s.effect === "outline") {
      g.lineJoin = "round";
      g.lineWidth = Math.max(2, s.size / 7);
      g.strokeStyle = s.accent;
      g.strokeText(line, ax, ly);
    }
    g.fillStyle = s.color;
    g.fillText(line, ax, ly);
    g.restore();
  });
}

export type Anchor9 = "tl" | "tc" | "tr" | "ml" | "mc" | "mr" | "bl" | "bc" | "br";

/** Top-left of a w×h box anchored inside W×H with a margin. */
export function anchorBox(anchor: Anchor9, W: number, H: number, w: number, h: number, margin: number) {
  const col = anchor[1];
  const row = anchor[0];
  const x = col === "l" ? margin : col === "r" ? W - w - margin : (W - w) / 2;
  const y = row === "t" ? margin : row === "b" ? H - h - margin : (H - h) / 2;
  return { x, y, align: (col === "l" ? "left" : col === "r" ? "right" : "center") as CanvasTextAlign };
}

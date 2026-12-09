export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Size {
  width: number;
  height: number;
}

/** "16:9" → 1.777…; "free" or garbage → null. */
export function parseRatio(r: string): number | null {
  const m = /^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/.exec(r.trim());
  if (!m) return null;
  const v = Number(m[1]) / Number(m[2]);
  return v > 0 && Number.isFinite(v) ? v : null;
}

export type Anchor = "center" | "top" | "bottom" | "left" | "right";

/** Largest rectangle of the given ratio inside w×h, placed at the anchor. */
export function ratioCrop(w: number, h: number, ratio: number, anchor: Anchor = "center"): Rect {
  let cw = w;
  let ch = Math.round(w / ratio);
  if (ch > h) {
    ch = h;
    cw = Math.round(h * ratio);
  }
  const x = anchor === "left" ? 0 : anchor === "right" ? w - cw : Math.round((w - cw) / 2);
  const y = anchor === "top" ? 0 : anchor === "bottom" ? h - ch : Math.round((h - ch) / 2);
  return { x, y, w: cw, h: ch };
}

/** A crop given in 0…1 fractions of the image, turned into whole pixels inside the image. */
export function fractionToPixels(f: Rect, w: number, h: number): Rect {
  const x = Math.max(0, Math.min(w - 1, Math.round(f.x * w)));
  const y = Math.max(0, Math.min(h - 1, Math.round(f.y * h)));
  return { x, y, w: Math.max(1, Math.min(w - x, Math.round(f.w * w))), h: Math.max(1, Math.min(h - y, Math.round(f.h * h))) };
}

/** Split w×h into rows×cols tiles; the last row/column takes any leftover pixels. */
export function gridTiles(w: number, h: number, rows: number, cols: number): Rect[] {
  const out: Rect[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = Math.floor((c * w) / cols);
      const y = Math.floor((r * h) / rows);
      out.push({ x, y, w: Math.floor(((c + 1) * w) / cols) - x, h: Math.floor(((r + 1) * h) / rows) - y });
    }
  }
  return out;
}

export type Direction = "horizontal" | "vertical";
export type Align = "start" | "center" | "end";

/**
 * Lay images in a row or column. With `match`, every image is scaled to the same height
 * (row) or width (column) so the strip has clean edges, like stitched screenshots.
 */
export function stripLayout(sizes: Size[], dir: Direction, gap: number, align: Align, match: boolean): { canvas: Size; places: Rect[] } {
  const along = dir === "horizontal" ? "width" : "height";
  const across = dir === "horizontal" ? "height" : "width";
  const target = match ? Math.min(...sizes.map((s) => s[across])) : 0;
  const scaled = sizes.map((s) => (match ? { [along]: Math.round((s[along] * target) / s[across]), [across]: target } : { ...s }) as Size);
  const thick = Math.max(...scaled.map((s) => s[across]));
  let pos = 0;
  const places = scaled.map((s) => {
    const off = align === "start" ? 0 : align === "end" ? thick - s[across] : Math.round((thick - s[across]) / 2);
    const r = dir === "horizontal" ? { x: pos, y: off, w: s.width, h: s.height } : { x: off, y: pos, w: s.width, h: s.height };
    pos += s[along] + gap;
    return r;
  });
  const length = pos - gap;
  return { canvas: dir === "horizontal" ? { width: length, height: thick } : { width: thick, height: length }, places };
}

/** Equal cells in a grid with `cols` columns; each image is fitted inside its cell. */
export function gridLayout(sizes: Size[], cols: number, cell: number, gap: number, captionH = 0): { canvas: Size; places: Rect[] } {
  const rows = Math.ceil(sizes.length / cols);
  const places = sizes.map((s, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const scale = Math.min(cell / s.width, cell / s.height);
    const w = Math.max(1, Math.round(s.width * scale));
    const h = Math.max(1, Math.round(s.height * scale));
    return { x: gap + c * (cell + gap) + Math.round((cell - w) / 2), y: gap + r * (cell + captionH + gap) + Math.round((cell - h) / 2), w, h };
  });
  return { canvas: { width: gap + cols * (cell + gap), height: gap + rows * (cell + captionH + gap) }, places };
}

export type Handle = "move" | "nw" | "ne" | "sw" | "se";
const MIN = 0.03;

/**
 * Move or resize a rectangle given in 0…1 fractions. `aspect` is width/height measured in
 * fraction units (pixel ratio × imageHeight / imageWidth), or null for a free shape.
 * The corner opposite the dragged handle stays put and the box never leaves the image.
 */
export function dragRect(start: Rect, handle: Handle, dx: number, dy: number, aspect: number | null): Rect {
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  if (handle === "move") {
    return { ...start, x: clamp(start.x + dx, 0, 1 - start.w), y: clamp(start.y + dy, 0, 1 - start.h) };
  }
  const left = handle === "nw" || handle === "sw";
  const top = handle === "nw" || handle === "ne";
  const ax = left ? start.x + start.w : start.x; // fixed corner
  const ay = top ? start.y + start.h : start.y;
  const maxW = left ? ax : 1 - ax;
  const maxH = top ? ay : 1 - ay;
  let w = clamp(start.w + (left ? -dx : dx), MIN, maxW);
  let h = clamp(start.h + (top ? -dy : dy), MIN, maxH);
  if (aspect) {
    // Follow whichever side the pointer moved more, then fit both inside the limits.
    if (Math.abs(dx) >= Math.abs(dy)) h = w / aspect;
    else w = h * aspect;
    if (h > maxH) [h, w] = [maxH, maxH * aspect];
    if (w > maxW) [w, h] = [maxW, maxW / aspect];
  }
  return { x: left ? ax - w : ax, y: top ? ay - h : ay, w, h };
}

/** The biggest centred box with the given fraction-space aspect, or the whole image. */
export function initialRect(aspect: number | null): Rect {
  if (!aspect) return { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
  const w = aspect >= 1 ? 0.9 : 0.9 * aspect;
  const h = w / aspect;
  return h > 0.9 ? initialRect2(aspect) : { x: (1 - w) / 2, y: (1 - h) / 2, w, h };
}
function initialRect2(aspect: number): Rect {
  const h = 0.9;
  const w = h * aspect;
  return { x: (1 - w) / 2, y: (1 - h) / 2, w, h };
}

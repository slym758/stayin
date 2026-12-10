import type { Img, RGB } from "./pixels";

const MAXD = Math.sqrt(3 * 255 * 255);
const dist = (d: Uint8ClampedArray, o: number, c: RGB) => Math.sqrt((d[o] - c[0]) ** 2 + (d[o + 1] - c[1]) ** 2 + (d[o + 2] - c[2]) ** 2) / MAXD;

/** The background guess: the most frequent colour along the border (quantised). */
export function borderColor(img: Img): RGB {
  const { data, width: w, height: h } = img;
  const counts = new Map<number, { n: number; sum: [number, number, number] }>();
  const add = (x: number, y: number) => {
    const o = (y * w + x) * 4;
    const key = ((data[o] >> 4) << 8) | ((data[o + 1] >> 4) << 4) | (data[o + 2] >> 4);
    const e = counts.get(key) ?? { n: 0, sum: [0, 0, 0] };
    e.n++;
    e.sum[0] += data[o];
    e.sum[1] += data[o + 1];
    e.sum[2] += data[o + 2];
    counts.set(key, e);
  };
  for (let x = 0; x < w; x++) {
    add(x, 0);
    add(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    add(0, y);
    add(w - 1, y);
  }
  const best = [...counts.values()].sort((a, b) => b.n - a.n)[0];
  return best.sum.map((v) => Math.round(v / best.n)) as RGB;
}

/**
 * Make a colour transparent. `tolerance` and `feather` are 0…100 (% of the colour space).
 * With `contiguous`, only background connected to the image border is removed, so the
 * same colour inside the subject (white eyes, a white shirt) is kept.
 */
export function removeColor(img: Img, color: RGB, tolerance: number, feather: number, contiguous: boolean) {
  const { data, width: w, height: h } = img;
  const t = tolerance / 100;
  const f = Math.max(0.0001, feather / 100);
  const alphaFor = (o: number) => {
    const d = dist(data, o, color);
    return d <= t ? 0 : d >= t + f ? 1 : (d - t) / f;
  };
  if (!contiguous) {
    for (let o = 0; o < data.length; o += 4) data[o + 3] = Math.round(data[o + 3] * alphaFor(o));
    return;
  }
  const seen = new Uint8Array(w * h);
  const stack: number[] = [];
  const push = (i: number) => {
    if (seen[i]) return;
    seen[i] = 1;
    if (alphaFor(i * 4) < 1) stack.push(i);
  };
  for (let x = 0; x < w; x++) {
    push(x);
    push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    push(y * w);
    push(y * w + w - 1);
  }
  while (stack.length) {
    const i = stack.pop()!;
    const o = i * 4;
    data[o + 3] = Math.round(data[o + 3] * alphaFor(o));
    const x = i % w;
    if (x > 0) push(i - 1);
    if (x < w - 1) push(i + 1);
    if (i >= w) push(i - w);
    if (i < w * (h - 1)) push(i + w);
  }
}

/** Ink on paper → ink in one colour on transparency. Darker than `threshold` (0…255) is kept. */
export function extractInk(img: Img, threshold: number, ink: RGB, smooth: number) {
  const d = img.data;
  for (let o = 0; o < d.length; o += 4) {
    const l = 0.299 * d[o] + 0.587 * d[o + 1] + 0.114 * d[o + 2];
    // soft edge of `smooth` levels above the threshold for anti-aliased strokes
    const a = l <= threshold ? 1 : l >= threshold + smooth ? 0 : 1 - (l - threshold) / Math.max(1, smooth);
    d[o] = ink[0];
    d[o + 1] = ink[1];
    d[o + 2] = ink[2];
    d[o + 3] = Math.round(a * 255 * (1 - (l / 255) * 0.35));
  }
}

/** Bounding box of pixels with alpha above `min`, grown by `pad`; null when empty. */
export function opaqueBounds(img: Img, min = 12, pad = 0): { x: number; y: number; w: number; h: number } | null {
  const { data, width: w, height: h } = img;
  let x0 = w;
  let y0 = h;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (data[(y * w + x) * 4 + 3] > min) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  if (x1 < 0) return null;
  x0 = Math.max(0, x0 - pad);
  y0 = Math.max(0, y0 - pad);
  x1 = Math.min(w - 1, x1 + pad);
  y1 = Math.min(h - 1, y1 + pad);
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/**
 * Chroma key for green (or blue) screens: pixels where the key channel dominates become
 * transparent, edges fade, and leftover colour spill on the subject is neutralised.
 */
export function chromaKey(img: Img, key: "green" | "blue", strength: number, softness: number, spill: boolean) {
  const d = img.data;
  const k = key === "green" ? 1 : 2;
  const [a, b] = key === "green" ? [0, 2] : [0, 1];
  const lo = 1 - strength / 100; // 0…1: lower = keys more
  const soft = Math.max(0.01, softness / 100);
  for (let o = 0; o < d.length; o += 4) {
    const other = Math.max(d[o + a], d[o + b]);
    const dom = (d[o + k] - other) / 255; // how much the key channel wins
    const t = lo * 0.5;
    const alpha = dom <= t ? 1 : dom >= t + soft ? 0 : 1 - (dom - t) / soft;
    d[o + 3] = Math.round(d[o + 3] * alpha);
    if (spill && d[o + k] > other) d[o + k] = other;
  }
}

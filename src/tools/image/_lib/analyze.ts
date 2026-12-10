import type { Img, RGB } from "./pixels";

export const toHex = ([r, g, b]: RGB) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

export function rgbToHsl([r, g, b]: RGB): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, Math.round(l * 100)];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round(h * 60), Math.round(s * 100), Math.round(l * 100)];
}

export interface Swatch {
  rgb: RGB;
  hex: string;
  /** Share of the sampled pixels, 0…1. */
  share: number;
}

/**
 * Dominant colours by k-means on (mostly) opaque pixels. Seeds are picked
 * farthest-first so the result is deterministic and covers distinct colours.
 */
export function palette(img: Img, k: number, iterations = 12): Swatch[] {
  const pts: RGB[] = [];
  const step = Math.max(1, Math.floor((img.width * img.height) / 20000));
  for (let i = 0; i < img.width * img.height; i += step) {
    const o = i * 4;
    if (img.data[o + 3] < 128) continue;
    pts.push([img.data[o], img.data[o + 1], img.data[o + 2]]);
  }
  if (!pts.length) return [];
  const d2 = (a: RGB, b: RGB) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  // seed: mean colour's nearest point, then farthest-first
  const mean: RGB = [0, 1, 2].map((c) => pts.reduce((s, p) => s + p[c], 0) / pts.length) as RGB;
  const centers: RGB[] = [pts.reduce((best, p) => (d2(p, mean) < d2(best, mean) ? p : best))];
  const near = pts.map((p) => d2(p, centers[0]));
  while (centers.length < Math.min(k, pts.length)) {
    let idx = 0;
    for (let i = 1; i < pts.length; i++) if (near[i] > near[idx]) idx = i;
    if (near[idx] === 0) break;
    centers.push([...pts[idx]] as RGB);
    pts.forEach((p, i) => (near[i] = Math.min(near[i], d2(p, centers[centers.length - 1]))));
  }
  const assign = new Int32Array(pts.length);
  for (let it = 0; it < iterations; it++) {
    const sum = centers.map(() => [0, 0, 0, 0]);
    pts.forEach((p, i) => {
      let best = 0;
      for (let c = 1; c < centers.length; c++) if (d2(p, centers[c]) < d2(p, centers[best])) best = c;
      assign[i] = best;
      const s = sum[best];
      s[0] += p[0];
      s[1] += p[1];
      s[2] += p[2];
      s[3]++;
    });
    sum.forEach((s, c) => {
      if (s[3]) centers[c] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]];
    });
  }
  const counts = centers.map(() => 0);
  assign.forEach((c) => counts[c]++);
  return centers
    .map((c, i) => ({ rgb: c.map(Math.round) as RGB, hex: toHex(c), share: counts[i] / pts.length }))
    .filter((s) => s.share > 0)
    .sort((a, b) => b.share - a.share);
}

export const ASCII_SETS = {
  standard: " .:-=+*#%@",
  detailed: " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",
  blocks: " ░▒▓█",
  binary: " 01",
} as const;
export type AsciiSet = keyof typeof ASCII_SETS;

/** Characters are about twice as tall as wide, so each cell covers 1 × 2 aspect of the image. */
export function toAscii(img: Img, cols: number, set: AsciiSet, invert: boolean): string {
  const chars = ASCII_SETS[set];
  const cw = img.width / cols;
  const ch = cw * 2;
  const rows = Math.max(1, Math.round(img.height / ch));
  const lines: string[] = [];
  for (let r = 0; r < rows; r++) {
    let line = "";
    for (let c = 0; c < cols; c++) {
      let sum = 0;
      let n = 0;
      const x0 = Math.floor(c * cw);
      const y0 = Math.floor(r * ch);
      const x1 = Math.min(img.width, Math.max(x0 + 1, Math.floor((c + 1) * cw)));
      const y1 = Math.min(img.height, Math.max(y0 + 1, Math.floor((r + 1) * ch)));
      for (let y = y0; y < y1; y++)
        for (let x = x0; x < x1; x++) {
          const o = (y * img.width + x) * 4;
          const a = img.data[o + 3] / 255;
          // transparent pixels count as white paper
          sum += (0.299 * img.data[o] + 0.587 * img.data[o + 1] + 0.114 * img.data[o + 2]) * a + 255 * (1 - a);
          n++;
        }
      let v = sum / n / 255; // 0 dark … 1 light
      if (!invert) v = 1 - v; // dark pixels → dense characters (for light backgrounds)
      line += chars[Math.min(chars.length - 1, Math.floor(v * chars.length))];
    }
    lines.push(line.replace(/\s+$/, ""));
  }
  return lines.join("\n");
}

/** Per-pixel difference of two same-size images: changed pixels in orange over a faded original. */
export function diff(a: Img, b: Img, tolerance: number): { img: Img; changed: number } {
  const out = new Uint8ClampedArray(a.data.length);
  let changed = 0;
  const t = tolerance * 3;
  for (let i = 0; i < a.data.length; i += 4) {
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]) + Math.abs(a.data[i + 3] - b.data[i + 3]);
    if (d > t) {
      changed++;
      out[i] = 255;
      out[i + 1] = 91;
      out[i + 2] = 31;
    } else {
      const l = 0.299 * a.data[i] + 0.587 * a.data[i + 1] + 0.114 * a.data[i + 2];
      out[i] = out[i + 1] = out[i + 2] = 200 + l * 0.2;
    }
    out[i + 3] = 255;
  }
  return { img: { data: out, width: a.width, height: a.height }, changed: changed / (a.width * a.height) };
}

export function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a;
}

/** 1920×1080 → "16:9"; awkward sizes fall back to a decimal ratio. */
export function aspectLabel(w: number, h: number): string {
  const g = gcd(w, h);
  const [x, y] = [w / g, h / g];
  return x <= 64 && y <= 64 ? `${x}:${y}` : `${(w / h).toFixed(2)}:1`;
}

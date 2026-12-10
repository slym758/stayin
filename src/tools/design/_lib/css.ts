import { contrast, formats, hslToRgb, parseColor, rgbToHsl, type Rgb } from "../color-converter/color";

export { contrast, parseColor, rgbToHsl, type Rgb };

/** "#ff5b1f", 0.4 → "rgba(255, 91, 31, 0.4)" */
export function rgba(hex: string, alpha: number): string {
  const c = parseColor(hex) ?? { r: 0, g: 0, b: 0, a: 1 };
  return alpha >= 1 ? formats({ ...c, a: 1 }).hex.toLowerCase() : `rgba(${c.r}, ${c.g}, ${c.b}, ${+alpha.toFixed(2)})`;
}

export const hex = (c: { r: number; g: number; b: number }) => formats({ ...c, a: 1 }).hex;

export function hslHex(h: number, s: number, l: number): string {
  return hex(hslToRgb(((h % 360) + 360) % 360, Math.max(0, Math.min(100, s)), Math.max(0, Math.min(100, l))));
}

/** Shift lightness of a colour by `d` percentage points. */
export function shade(input: string, d: number): string {
  const c = parseColor(input);
  if (!c) return input;
  const { h, s, l } = rgbToHsl(c);
  return hslHex(h, s, l + d);
}

/** Round to at most 3 decimals and drop trailing zeros. */
export const num = (v: number, d = 3) => String(+v.toFixed(d));

/** Format a CSS declarations object as text. */
export function cssText(decl: Record<string, string | number | undefined>, selector?: string): string {
  const body = Object.entries(decl)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${selector ? "  " : ""}${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}: ${v};`)
    .join("\n");
  return selector ? `${selector} {\n${body}\n}` : body;
}

/** Fluid value: clamp(min, a + b·vw, max) between two viewport widths (px). Root font size for rem output. */
export function fluidClamp(minPx: number, maxPx: number, minVw: number, maxVw: number, root = 16, unit: "rem" | "px" = "rem"): string {
  const slope = (maxPx - minPx) / (maxVw - minVw);
  const intercept = minPx - slope * minVw;
  const u = (px: number) => (unit === "rem" ? `${num(px / root, 4)}rem` : `${num(px, 2)}px`);
  const [lo, hi] = minPx <= maxPx ? [minPx, maxPx] : [maxPx, minPx];
  return `clamp(${u(lo)}, ${u(intercept)} + ${num(slope * 100, 4)}vw, ${u(hi)})`;
}

/** Typographic scale: steps below and above the base. */
export function typeScale(base: number, ratio: number, below = 2, above = 6): { step: number; px: number }[] {
  const out: { step: number; px: number }[] = [];
  for (let i = -below; i <= above; i++) out.push({ step: i, px: +(base * ratio ** i).toFixed(2) });
  return out;
}

export type Harmony = "complementary" | "analogous" | "triadic" | "split" | "tetradic" | "monochrome";

/** Colour harmony from a base colour, as hex strings (base first). */
export function harmony(base: string, kind: Harmony): string[] {
  const c = parseColor(base);
  if (!c) return [];
  const { h, s, l } = rgbToHsl(c);
  const at = (dh: number, dl = 0) => (dh === 0 && dl === 0 ? hex(c) : hslHex(h + dh, s, l + dl));
  switch (kind) {
    case "complementary": return [at(0), at(0, l > 50 ? -20 : 20), at(180), at(180, l > 50 ? -20 : 20)];
    case "analogous": return [at(-60), at(-30), at(0), at(30), at(60)];
    case "triadic": return [at(0), at(120), at(240)];
    case "split": return [at(0), at(150), at(210)];
    case "tetradic": return [at(0), at(90), at(180), at(270)];
    case "monochrome": return [-36, -18, 0, 18, 36].map((d) => (d ? hslHex(h, s, Math.max(6, Math.min(94, l + d))) : hex(c)));
  }
}

/** 50…950 tint/shade ramp like design systems use. */
export function ramp(base: string): { name: number; hex: string }[] {
  const c = parseColor(base);
  if (!c) return [];
  const { h, s } = rgbToHsl(c);
  const L = [97, 93, 86, 76, 64, 52, 42, 34, 26, 18, 11];
  return [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((name, i) => ({ name, hex: hslHex(h, s, L[i]) }));
}

/** WCAG levels for a contrast ratio. */
export function wcag(ratio: number) {
  return { aaNormal: ratio >= 4.5, aaLarge: ratio >= 3, aaaNormal: ratio >= 7, aaaLarge: ratio >= 4.5, ui: ratio >= 3 };
}

/** Nudge the foreground's lightness until it reaches `target` contrast against bg; null if impossible. */
export function fixContrast(fg: string, bg: string, target = 4.5): string | null {
  const f = parseColor(fg), b = parseColor(bg);
  if (!f || !b) return null;
  if (contrast(f, b) >= target) return hex(f);
  const { h, s, l } = rgbToHsl(f);
  for (let d = 1; d <= 100; d++) {
    for (const dir of [-1, 1]) {
      const cand = parseColor(hslHex(h, s, l + dir * d))!;
      if (l + dir * d >= 0 && l + dir * d <= 100 && contrast(cand, b) >= target) return hex(cand);
    }
  }
  return null;
}

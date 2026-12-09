/**
 * Pure pixel operations on RGBA buffers. No DOM, so they run in workers and in tests.
 * Every function either edits `img` in place or returns a new image of the same size.
 */
export interface Img {
  data: Uint8ClampedArray;
  width: number;
  height: number;
}

export type RGB = [number, number, number];

const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);
export const luma = (r: number, g: number, b: number) => 0.299 * r + 0.587 * g + 0.114 * b;

export function hexToRgb(hex: string): RGB {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  const n = m ? parseInt(m[1], 16) : 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function cloneImg(img: Img): Img {
  return { data: new Uint8ClampedArray(img.data), width: img.width, height: img.height };
}

/** Run f on every pixel's colour channels; alpha is left alone. */
function each(img: Img, f: (r: number, g: number, b: number, i: number) => void) {
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) f(d[i], d[i + 1], d[i + 2], i);
}

function set(d: Uint8ClampedArray, i: number, r: number, g: number, b: number) {
  d[i] = r;
  d[i + 1] = g;
  d[i + 2] = b;
}

/** Blend the edited image back towards the original: amount 1 = full effect. */
export function mix(original: Img, edited: Img, amount: number): Img {
  if (amount >= 1) return edited;
  const a = Math.max(0, amount);
  const o = original.data;
  const e = edited.data;
  for (let i = 0; i < e.length; i++) e[i] = o[i] + (e[i] - o[i]) * a;
  return edited;
}

export function grayscale(img: Img) {
  each(img, (r, g, b, i) => {
    const y = luma(r, g, b);
    set(img.data, i, y, y, y);
  });
}

export function sepia(img: Img) {
  each(img, (r, g, b, i) => set(img.data, i, 0.393 * r + 0.769 * g + 0.189 * b, 0.349 * r + 0.686 * g + 0.168 * b, 0.272 * r + 0.534 * g + 0.131 * b));
}

export function invert(img: Img) {
  each(img, (r, g, b, i) => set(img.data, i, 255 - r, 255 - g, 255 - b));
}

/** Shadows take `dark`, highlights take `light`, everything between is blended by brightness. */
export function duotone(img: Img, dark: RGB, light: RGB) {
  each(img, (r, g, b, i) => {
    const t = luma(r, g, b) / 255;
    set(img.data, i, dark[0] + (light[0] - dark[0]) * t, dark[1] + (light[1] - dark[1]) * t, dark[2] + (light[2] - dark[2]) * t);
  });
}

/** Tint with one colour, keeping the light and shade of the photo. */
export function colorize(img: Img, color: RGB) {
  each(img, (r, g, b, i) => {
    const t = luma(r, g, b) / 255;
    // Below mid-grey darken towards black, above lighten towards white: keeps contrast.
    const ch = (c: number) => (t < 0.5 ? c * t * 2 : c + (255 - c) * (t - 0.5) * 2);
    set(img.data, i, ch(color[0]), ch(color[1]), ch(color[2]));
  });
}

export function posterize(img: Img, levels: number) {
  const step = 255 / Math.max(1, levels - 1);
  const q = (v: number) => Math.round(v / step) * step;
  each(img, (r, g, b, i) => set(img.data, i, q(r), q(g), q(b)));
}

export function threshold(img: Img, cutoff: number) {
  each(img, (r, g, b, i) => {
    const v = luma(r, g, b) >= cutoff ? 255 : 0;
    set(img.data, i, v, v, v);
  });
}

export function solarize(img: Img, cutoff: number) {
  const s = (v: number) => (v > cutoff ? 255 - v : v);
  each(img, (r, g, b, i) => set(img.data, i, s(r), s(g), s(b)));
}

/** Gamma > 1 brightens the midtones, < 1 darkens them. Black and white stay put. */
export function gamma(img: Img, g: number) {
  const lut = new Uint8ClampedArray(256);
  for (let v = 0; v < 256; v++) lut[v] = 255 * Math.pow(v / 255, 1 / g);
  each(img, (r, gg, b, i) => set(img.data, i, lut[r], lut[gg], lut[b]));
}

/** Rotate hues around the colour wheel (same matrix as CSS hue-rotate). */
export function hueRotate(img: Img, degrees: number) {
  const a = (degrees * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const m = [
    0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928,
    0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283,
    0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072,
  ];
  each(img, (r, g, b, i) => set(img.data, i, m[0] * r + m[1] * g + m[2] * b, m[3] * r + m[4] * g + m[5] * b, m[6] * r + m[7] * g + m[8] * b));
}

export interface Adjust {
  /** All in -100…100 except fade (0…100). */
  brightness?: number;
  contrast?: number;
  saturation?: number;
  warmth?: number;
  tint?: number;
  fade?: number;
}

/** The everyday photo sliders, applied in one pass. */
export function adjust(img: Img, p: Adjust) {
  const br = (p.brightness ?? 0) * 1.28;
  const ct = (p.contrast ?? 0) / 100;
  const cf = ct >= 0 ? 1 + ct * 1.5 : 1 + ct;
  const sat = 1 + (p.saturation ?? 0) / 100;
  const warm = (p.warmth ?? 0) * 0.3;
  const tint = (p.tint ?? 0) * 0.25;
  const fade = (p.fade ?? 0) / 100;
  each(img, (r, g, b, i) => {
    r += br + warm;
    g += br - tint;
    b += br - warm;
    r = (r - 128) * cf + 128;
    g = (g - 128) * cf + 128;
    b = (b - 128) * cf + 128;
    const y = luma(r, g, b);
    r = y + (r - y) * sat;
    g = y + (g - y) * sat;
    b = y + (b - y) * sat;
    // Fade lifts the blacks and softens the whites, like matte film.
    if (fade) {
      r = r * (1 - fade * 0.25) + fade * 40;
      g = g * (1 - fade * 0.25) + fade * 40;
      b = b * (1 - fade * 0.25) + fade * 40;
    }
    set(img.data, i, clamp(r), clamp(g), clamp(b));
  });
}

/** Separable box blur, three passes ≈ Gaussian. Radius in pixels. Returns a new image. */
export function blur(img: Img, radius: number): Img {
  const r = Math.max(0, Math.round(radius));
  const out = cloneImg(img);
  if (r === 0) return out;
  const { width: w, height: h } = img;
  const tmp = new Float32Array(img.data.length);
  const pass = (src: ArrayLike<number>, dst: Float32Array | Uint8ClampedArray, horizontal: boolean) => {
    const len = horizontal ? w : h;
    const lines = horizontal ? h : w;
    const win = r * 2 + 1;
    for (let line = 0; line < lines; line++) {
      for (let ch = 0; ch < 4; ch++) {
        const at = (k: number) => {
          const p = k < 0 ? 0 : k >= len ? len - 1 : k;
          return ((horizontal ? line * w + p : p * w + line) << 2) + ch;
        };
        let sum = 0;
        for (let k = -r; k <= r; k++) sum += src[at(k)];
        for (let k = 0; k < len; k++) {
          dst[at(k)] = sum / win;
          sum += src[at(k + r + 1)] - src[at(k - r)];
        }
      }
    }
  };
  for (let n = 0; n < 3; n++) {
    pass(n === 0 ? img.data : out.data, tmp, true);
    pass(tmp, out.data, false);
  }
  return out;
}

/** Unsharp mask: push each pixel away from its blurred neighbourhood. */
export function sharpen(img: Img, amount: number, radius: number): Img {
  const soft = blur(img, radius);
  const d = img.data;
  const s = soft.data;
  for (let i = 0; i < d.length; i += 4) {
    for (let c = 0; c < 3; c++) d[i + c] = clamp(d[i + c] + (d[i + c] - s[i + c]) * amount);
  }
  return img;
}

function lumaPlane(img: Img): Float32Array {
  const p = new Float32Array(img.width * img.height);
  for (let i = 0, j = 0; j < p.length; i += 4, j++) p[j] = luma(img.data[i], img.data[i + 1], img.data[i + 2]);
  return p;
}

/** Sobel edge strength. `dark` draws black lines on white, like an outline drawing. */
export function edges(img: Img, strength: number, dark: boolean) {
  const { width: w, height: h } = img;
  const y = lumaPlane(img);
  const at = (x: number, yy: number) => y[Math.min(h - 1, Math.max(0, yy)) * w + Math.min(w - 1, Math.max(0, x))];
  for (let yy = 0; yy < h; yy++) {
    for (let x = 0; x < w; x++) {
      const gx = -at(x - 1, yy - 1) - 2 * at(x - 1, yy) - at(x - 1, yy + 1) + at(x + 1, yy - 1) + 2 * at(x + 1, yy) + at(x + 1, yy + 1);
      const gy = -at(x - 1, yy - 1) - 2 * at(x, yy - 1) - at(x + 1, yy - 1) + at(x - 1, yy + 1) + 2 * at(x, yy + 1) + at(x + 1, yy + 1);
      let v = clamp(Math.hypot(gx, gy) * strength * 0.5);
      if (dark) v = 255 - v;
      set(img.data, (yy * w + x) * 4, v, v, v);
    }
  }
}

/** Raised-relief look: directional difference on a mid-grey base. */
export function emboss(img: Img, strength: number) {
  const { width: w, height: h } = img;
  const y = lumaPlane(img);
  const at = (x: number, yy: number) => y[Math.min(h - 1, Math.max(0, yy)) * w + Math.min(w - 1, Math.max(0, x))];
  for (let yy = 0; yy < h; yy++) {
    for (let x = 0; x < w; x++) {
      const v = clamp(128 + (at(x + 1, yy + 1) - at(x - 1, yy - 1)) * strength);
      set(img.data, (yy * w + x) * 4, v, v, v);
    }
  }
}

/** Pencil drawing: colour-dodge the grey image with its blurred negative. */
export function sketch(img: Img, softness: number, darkness: number) {
  grayscale(img);
  const neg = cloneImg(img);
  invert(neg);
  const soft = blur(neg, softness);
  const d = img.data;
  const s = soft.data;
  const g = 1 + darkness / 50;
  for (let i = 0; i < d.length; i += 4) {
    const base = d[i];
    const top = s[i];
    let v = top >= 255 ? 255 : Math.min(255, (base * 255) / (255 - top));
    v = 255 * Math.pow(v / 255, g);
    set(d, i, v, v, v);
  }
}

/** Average colour of each block, filled flat. */
export function pixelate(img: Img, size: number, region?: { x: number; y: number; w: number; h: number }) {
  const s = Math.max(2, Math.round(size));
  const { width: W, height: H, data: d } = img;
  const x0 = region ? Math.max(0, Math.round(region.x)) : 0;
  const y0 = region ? Math.max(0, Math.round(region.y)) : 0;
  const x1 = region ? Math.min(W, Math.round(region.x + region.w)) : W;
  const y1 = region ? Math.min(H, Math.round(region.y + region.h)) : H;
  for (let by = y0; by < y1; by += s) {
    for (let bx = x0; bx < x1; bx += s) {
      const ex = Math.min(bx + s, x1);
      const ey = Math.min(by + s, y1);
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let y = by; y < ey; y++) for (let x = bx; x < ex; x++) {
        const i = (y * W + x) * 4;
        r += d[i]; g += d[i + 1]; b += d[i + 2]; a += d[i + 3]; n++;
      }
      for (let y = by; y < ey; y++) for (let x = bx; x < ex; x++) {
        const i = (y * W + x) * 4;
        d[i] = r / n; d[i + 1] = g / n; d[i + 2] = b / n; d[i + 3] = a / n;
      }
    }
  }
}

/** Comic-style dots: darker cells get bigger dots. `color` keeps each cell's colour. */
export function halftone(img: Img, size: number, color: boolean) {
  const s = Math.max(3, Math.round(size));
  const { width: W, height: H } = img;
  const src = cloneImg(img).data;
  const d = img.data;
  for (let by = 0; by < H; by += s) {
    for (let bx = 0; bx < W; bx += s) {
      let r = 0, g = 0, b = 0, n = 0;
      for (let y = by; y < Math.min(by + s, H); y++) for (let x = bx; x < Math.min(bx + s, W); x++) {
        const i = (y * W + x) * 4;
        r += src[i]; g += src[i + 1]; b += src[i + 2]; n++;
      }
      r /= n; g /= n; b /= n;
      const radius = (s / 2) * Math.SQRT2 * Math.sqrt(1 - luma(r, g, b) / 255);
      const cx = bx + s / 2;
      const cy = by + s / 2;
      for (let y = by; y < Math.min(by + s, H); y++) for (let x = bx; x < Math.min(bx + s, W); x++) {
        const dist = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
        // One pixel of soft edge keeps the dots round instead of jagged.
        const cover = Math.max(0, Math.min(1, radius - dist + 0.5));
        const ink: RGB = color ? [r * 0.85, g * 0.85, b * 0.85] : [20, 20, 20];
        const i = (y * W + x) * 4;
        set(d, i, 255 + (ink[0] - 255) * cover, 255 + (ink[1] - 255) * cover, 255 + (ink[2] - 255) * cover);
      }
    }
  }
}

/** Darken towards the edges. strength 0…1, size 0…1 (how far the clear centre reaches). */
export function vignette(img: Img, strength: number, size: number) {
  const { width: W, height: H, data: d } = img;
  const inner = 0.25 + size * 0.6;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = (x / W - 0.5) * 2;
      const dy = (y / H - 0.5) * 2;
      const dist = Math.sqrt(dx * dx + dy * dy) / Math.SQRT2;
      const t = Math.max(0, Math.min(1, (dist - inner) / (1.05 - inner)));
      const f = 1 - strength * t * t * (3 - 2 * t);
      const i = (y * W + x) * 4;
      set(d, i, d[i] * f, d[i + 1] * f, d[i + 2] * f);
    }
  }
}

/** Small deterministic PRNG so the same settings always give the same grain. */
export function prng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function grain(img: Img, amount: number, mono: boolean, seed = 7) {
  const rnd = prng(seed);
  each(img, (r, g, b, i) => {
    const n = (rnd() + rnd() - 1) * amount;
    if (mono) set(img.data, i, clamp(r + n), clamp(g + n), clamp(b + n));
    else set(img.data, i, clamp(r + n), clamp(g + (rnd() + rnd() - 1) * amount), clamp(b + (rnd() + rnd() - 1) * amount));
  });
}

/** Shift the red and blue channels apart: the "glitch" look. */
export function rgbSplit(img: Img, offset: number) {
  const { width: W, height: H } = img;
  const src = cloneImg(img).data;
  const o = Math.round(offset);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      img.data[i] = src[(y * W + Math.min(W - 1, Math.max(0, x - o))) * 4];
      img.data[i + 2] = src[(y * W + Math.min(W - 1, Math.max(0, x + o))) * 4 + 2];
    }
  }
}

export function scanlines(img: Img, gap: number, strength: number) {
  const { width: W, height: H, data: d } = img;
  const g = Math.max(2, Math.round(gap));
  for (let y = 0; y < H; y++) {
    if (y % g !== 0) continue;
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      set(d, i, d[i] * (1 - strength), d[i + 1] * (1 - strength), d[i + 2] * (1 - strength));
    }
  }
}

export type Vision = "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";

/** Machado, Oliveira & Fernandes (2009) matrices at full severity, applied in linear light. */
const VISION: Record<Exclude<Vision, "achromatopsia">, number[]> = {
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
};

const toLinear = new Float32Array(256).map((_, v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
});
const toSrgb = (c: number) => clamp(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(0, c), 1 / 2.4) - 0.055));

export function simulateVision(rgb: RGB, type: Vision): RGB {
  const [r, g, b] = rgb.map((v) => toLinear[Math.round(clamp(v))]);
  if (type === "achromatopsia") {
    const y = toSrgb(0.2126 * r + 0.7152 * g + 0.0722 * b);
    return [y, y, y];
  }
  const m = VISION[type];
  return [toSrgb(m[0] * r + m[1] * g + m[2] * b), toSrgb(m[3] * r + m[4] * g + m[5] * b), toSrgb(m[6] * r + m[7] * g + m[8] * b)];
}

export function colorBlind(img: Img, type: Vision) {
  each(img, (r, g, b, i) => {
    const [x, y, z] = simulateVision([r, g, b], type);
    set(img.data, i, x, y, z);
  });
}

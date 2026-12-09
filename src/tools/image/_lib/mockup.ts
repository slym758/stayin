import { roundRectPath, surface, type Ctx2D } from "./compose";
import { FONTS } from "./text";

export type Frame = "none" | "browser" | "macos" | "windows" | "phone" | "laptop";
export type Theme = "light" | "dark";

export const BACKDROPS = {
  sunset: ["#FF8A5B", "#F8C79E"],
  lavender: ["#C7BFF3", "#B4D5F3"],
  mint: ["#AEE0C8", "#F2DC96"],
  rose: ["#F3B3C5", "#E9B8E4"],
  ocean: ["#4F7CF7", "#7FD6E8"],
  night: ["#1A1915", "#3A372F"],
  paper: ["#F3EEE4", "#F3EEE4"],
} as const;
export type Backdrop = keyof typeof BACKDROPS | "transparent" | "custom";

export interface MockupOptions {
  frame: Frame;
  theme: Theme;
  url: string;
  title: string;
  backdrop: Backdrop;
  custom: string;
  /** Space around the frame, % of the framed width. 0 = no backdrop at all. */
  padding: number;
  shadow: boolean;
  /** Corner radius of windows and the plain screenshot, % of width. */
  radius: number;
}

const C = {
  light: { bar: "#EDEBE6", text: "#4A463D", pill: "#FFFFFF", line: "#D9D5CC", glyph: "#6B675E" },
  dark: { bar: "#2B2925", text: "#D8D3C8", pill: "#1E1C19", line: "#3C3934", glyph: "#A7A196" },
};

function dots(g: Ctx2D, x: number, cy: number, r: number) {
  ["#FF5F57", "#FEBC2E", "#28C840"].forEach((col, i) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(x + r + i * r * 3.2, cy, r, 0, Math.PI * 2);
    g.fill();
  });
}

function label(g: Ctx2D, text: string, x: number, y: number, px: number, color: string, align: CanvasTextAlign, max: number) {
  g.font = `500 ${Math.round(px)}px ${FONTS.sans}`;
  g.fillStyle = color;
  g.textAlign = align;
  g.textBaseline = "middle";
  let t = text;
  while (t.length > 1 && g.measureText(t).width > max) t = t.slice(0, -1);
  g.fillText(t === text ? t : t.slice(0, -1) + "…", x, y);
}

/** The screenshot inside its device or window, on a transparent canvas. */
function framed(img: CanvasImageSource & { width: number; height: number }, o: MockupOptions): OffscreenCanvas {
  const w = img.width;
  const h = img.height;
  const c = C[o.theme];
  const r = (w * o.radius) / 100;
  const unit = Math.max(w, 640) / 100; // chrome scales with the screenshot

  if (o.frame === "none") {
    const { canvas, g } = surface(w, h);
    roundRectPath(g, 0, 0, w, h, r);
    g.clip();
    g.drawImage(img, 0, 0);
    return canvas;
  }

  if (o.frame === "browser" || o.frame === "macos" || o.frame === "windows") {
    const bar = Math.round(unit * (o.frame === "browser" ? 5.2 : 4));
    const { canvas, g } = surface(w, h + bar);
    roundRectPath(g, 0, 0, w, h + bar, Math.max(r, unit * 0.8));
    g.clip();
    g.fillStyle = c.bar;
    g.fillRect(0, 0, w, bar);
    g.fillStyle = c.line;
    g.fillRect(0, bar - Math.max(1, unit * 0.12), w, Math.max(1, unit * 0.12));
    g.drawImage(img, 0, bar);
    const cy = bar / 2;
    const px = unit * 1.45;
    if (o.frame === "windows") {
      label(g, o.title, unit * 2, cy, px, c.text, "left", w * 0.6);
      // minimise, maximise, close glyphs
      g.strokeStyle = c.glyph;
      g.lineWidth = Math.max(1, unit * 0.14);
      const s = unit * 0.9;
      const x0 = w - unit * 13;
      g.beginPath();
      g.moveTo(x0, cy);
      g.lineTo(x0 + s, cy);
      g.stroke();
      g.strokeRect(x0 + unit * 4.4, cy - s / 2, s, s);
      g.beginPath();
      g.moveTo(x0 + unit * 8.8, cy - s / 2);
      g.lineTo(x0 + unit * 8.8 + s, cy + s / 2);
      g.moveTo(x0 + unit * 8.8 + s, cy - s / 2);
      g.lineTo(x0 + unit * 8.8, cy + s / 2);
      g.stroke();
    } else {
      dots(g, unit * 1.8, cy, unit * 0.62);
      if (o.frame === "macos") label(g, o.title, w / 2, cy, px, c.text, "center", w * 0.6);
      else {
        const pw = Math.min(w * 0.56, unit * 60);
        const ph = bar * 0.6;
        g.fillStyle = c.pill;
        roundRectPath(g, (w - pw) / 2, cy - ph / 2, pw, ph, ph / 2);
        g.fill();
        label(g, o.url, w / 2, cy, px * 0.95, c.text, "center", pw - unit * 4);
      }
    }
    return canvas;
  }

  if (o.frame === "phone") {
    // Sized from the short side so portrait and landscape shots get the same bezel.
    const short = Math.min(w, h);
    const b = Math.round(short * 0.045);
    const W = w + b * 2;
    const H = h + b * 2;
    const outer = short * 0.14;
    const { canvas, g } = surface(W, H);
    g.fillStyle = o.theme === "dark" ? "#111110" : "#1F1E1B";
    roundRectPath(g, 0, 0, W, H, outer);
    g.fill();
    g.save();
    roundRectPath(g, b, b, w, h, outer - b);
    g.clip();
    g.drawImage(img, b, b);
    g.restore();
    g.fillStyle = "#000";
    const il = short * 0.28;
    const it = short * 0.07;
    if (h >= w) roundRectPath(g, (W - il) / 2, b + short * 0.03, il, it, it / 2);
    else roundRectPath(g, b + short * 0.03, (H - il) / 2, it, il, it / 2);
    g.fill();
    return canvas;
  }

  // laptop
  const b = Math.round(w * 0.028);
  const top = Math.round(b * 1.6);
  const sw = w + b * 2;
  const sh = h + b + top;
  const lip = Math.round(w * 0.1);
  const baseH = Math.round(w * 0.035);
  const W = sw + lip * 2;
  const { canvas, g } = surface(W, sh + baseH);
  g.fillStyle = "#1F1E1B";
  roundRectPath(g, lip, 0, sw, sh + b, b * 1.2);
  g.fill();
  g.drawImage(img, lip + b, top);
  g.fillStyle = "#3A3832";
  g.beginPath();
  g.arc(W / 2, top / 2, b * 0.22, 0, Math.PI * 2);
  g.fill();
  const grad = g.createLinearGradient(0, sh, 0, sh + baseH);
  grad.addColorStop(0, o.theme === "dark" ? "#55524B" : "#D9D5CC");
  grad.addColorStop(1, o.theme === "dark" ? "#2E2C28" : "#A9A49A");
  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(0, sh);
  g.lineTo(W, sh);
  g.lineTo(W - lip * 0.25, sh + baseH);
  g.lineTo(lip * 0.25, sh + baseH);
  g.closePath();
  g.fill();
  g.fillStyle = "rgba(0,0,0,.18)";
  roundRectPath(g, W / 2 - w * 0.08, sh, w * 0.16, baseH * 0.35, baseH * 0.2);
  g.fill();
  return canvas;
}

/** Device or window around the screenshot, on a backdrop with padding and a soft shadow. */
export function mockup(img: CanvasImageSource & { width: number; height: number }, o: MockupOptions): OffscreenCanvas {
  const art = framed(img, o);
  const pad = Math.round((art.width * o.padding) / 100);
  const { canvas, g } = surface(art.width + pad * 2, art.height + pad * 2);
  if (pad > 0 && o.backdrop !== "transparent") {
    const [a, b] = o.backdrop === "custom" ? [o.custom, o.custom] : BACKDROPS[o.backdrop];
    const grad = g.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, a);
    grad.addColorStop(1, b);
    g.fillStyle = grad;
    g.fillRect(0, 0, canvas.width, canvas.height);
  }
  if (o.shadow && pad > 0) {
    g.shadowColor = "rgba(26,25,21,.35)";
    g.shadowBlur = pad * 0.6;
    g.shadowOffsetY = pad * 0.18;
  }
  g.drawImage(art, pad, pad);
  return canvas;
}

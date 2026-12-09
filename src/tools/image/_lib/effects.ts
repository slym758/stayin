import type { Localized } from "@/i18n/config";
import * as px from "./pixels";
import type { Img } from "./pixels";

type L = Localized;
export type Param =
  | { key: string; kind: "range"; label: L; min: number; max: number; step?: number; default: number; unit?: string }
  | { key: string; kind: "color"; label: L; default: string }
  | { key: string; kind: "toggle"; label: L; default: boolean }
  | { key: string; kind: "choice"; label: L; default: string; options: { value: string; label: L }[] };

type Values = Record<string, number | string | boolean>;

export interface Effect {
  name: L;
  params: Param[];
  /** Edit in place or return a new image. `variant` is set when one input makes several outputs. */
  apply: (img: Img, p: Values, variant?: string) => Img | void;
  /** Several outputs from one input, e.g. every type of colour blindness. */
  variants?: (p: Values) => string[];
}

const amount: Param = { key: "amount", kind: "range", label: { tr: "Yoğunluk", en: "Strength" }, min: 0, max: 100, default: 100, unit: "%" };
const n = (v: unknown) => Number(v);

/** Film looks: named mixes of the everyday adjustments. */
export const LOOKS: Record<string, { name: L; adjust: px.Adjust; gray?: boolean; sepia?: number; vignette?: number; grain?: number }> = {
  noir: { name: { tr: "Noir", en: "Noir" }, adjust: { contrast: 35, brightness: -4 }, gray: true, vignette: 0.45 },
  warm: { name: { tr: "Sıcak", en: "Warm" }, adjust: { warmth: 40, saturation: 10 } },
  cool: { name: { tr: "Soğuk", en: "Cool" }, adjust: { warmth: -40, tint: -6, saturation: 5 } },
  matte: { name: { tr: "Mat", en: "Matte" }, adjust: { fade: 50, contrast: -15, saturation: -10 } },
  vintage: { name: { tr: "Eski fotoğraf", en: "Vintage" }, adjust: { fade: 30, warmth: 15, contrast: -5 }, sepia: 0.45, vignette: 0.35, grain: 10 },
  vivid: { name: { tr: "Canlı", en: "Vivid" }, adjust: { saturation: 45, contrast: 15 } },
  chrome: { name: { tr: "Krom", en: "Chrome" }, adjust: { contrast: 25, saturation: -20, brightness: 5 } },
  dramatic: { name: { tr: "Dramatik", en: "Dramatic" }, adjust: { contrast: 45, saturation: -15, brightness: -8 }, vignette: 0.5 },
  sunset: { name: { tr: "Gün batımı", en: "Sunset" }, adjust: { warmth: 55, tint: 15, saturation: 20 } },
  fadedmono: { name: { tr: "Soluk siyah-beyaz", en: "Faded mono" }, adjust: { fade: 45, contrast: -5 }, gray: true },
  film: { name: { tr: "Film", en: "Film" }, adjust: { fade: 20, contrast: 10, warmth: 8, saturation: -8 }, grain: 18 },
  dreamy: { name: { tr: "Rüya", en: "Dreamy" }, adjust: { brightness: 10, contrast: -20, saturation: -5, fade: 25, tint: 10 } },
};

export const VISIONS: px.Vision[] = ["protanopia", "deuteranopia", "tritanopia", "achromatopsia"];
export const VISION_NAMES: Record<px.Vision, L> = {
  protanopia: { tr: "Protanopi (kırmızı körlüğü)", en: "Protanopia (no red)" },
  deuteranopia: { tr: "Döteranopi (yeşil körlüğü)", en: "Deuteranopia (no green)" },
  tritanopia: { tr: "Tritanopi (mavi körlüğü)", en: "Tritanopia (no blue)" },
  achromatopsia: { tr: "Akromatopsi (renk yok)", en: "Achromatopsia (no colour)" },
};

export const EFFECTS = {
  look: {
    name: { tr: "Film görünümü", en: "Film look" },
    params: [
      { key: "look", kind: "choice", label: { tr: "Görünüm", en: "Look" }, default: "warm", options: Object.entries(LOOKS).map(([value, l]) => ({ value, label: l.name })) },
      { ...amount, label: { tr: "Etki", en: "Intensity" } },
    ],
    apply(img, p) {
      const look = LOOKS[String(p.look)] ?? LOOKS.warm;
      const before = px.cloneImg(img);
      if (look.gray) px.grayscale(img);
      if (look.sepia) {
        const plain = px.cloneImg(img);
        px.sepia(img);
        px.mix(plain, img, look.sepia);
      }
      px.adjust(img, look.adjust);
      if (look.vignette) px.vignette(img, look.vignette, 0.5);
      if (look.grain) px.grain(img, look.grain, true);
      return px.mix(before, img, n(p.amount) / 100);
    },
  },
  grayscale: { name: { tr: "Siyah-beyaz", en: "Grayscale" }, params: [amount], apply: (img, p) => { const o = px.cloneImg(img); px.grayscale(img); return px.mix(o, img, n(p.amount) / 100); } },
  sepia: { name: { tr: "Sepya", en: "Sepia" }, params: [amount], apply: (img, p) => { const o = px.cloneImg(img); px.sepia(img); return px.mix(o, img, n(p.amount) / 100); } },
  invert: { name: { tr: "Negatif", en: "Invert" }, params: [], apply: (img) => px.invert(img) },
  duotone: {
    name: { tr: "Çift ton", en: "Duotone" },
    params: [
      { key: "dark", kind: "color", label: { tr: "Gölge rengi", en: "Shadow colour" }, default: "#1f2a6b" },
      { key: "light", kind: "color", label: { tr: "Işık rengi", en: "Highlight colour" }, default: "#ffb38a" },
    ],
    apply: (img, p) => px.duotone(img, px.hexToRgb(String(p.dark)), px.hexToRgb(String(p.light))),
  },
  posterize: { name: { tr: "Posterleştir", en: "Posterize" }, params: [{ key: "levels", kind: "range", label: { tr: "Renk seviyesi", en: "Levels" }, min: 2, max: 16, default: 4 }], apply: (img, p) => px.posterize(img, n(p.levels)) },
  threshold: { name: { tr: "Eşik (saf siyah-beyaz)", en: "Threshold" }, params: [{ key: "cutoff", kind: "range", label: { tr: "Eşik", en: "Cutoff" }, min: 1, max: 254, default: 128 }], apply: (img, p) => px.threshold(img, n(p.cutoff)) },
  emboss: { name: { tr: "Kabartma", en: "Emboss" }, params: [{ key: "strength", kind: "range", label: { tr: "Derinlik", en: "Depth" }, min: 1, max: 6, step: 0.5, default: 2 }], apply: (img, p) => px.emboss(img, n(p.strength)) },
  edges: {
    name: { tr: "Kenar bulma", en: "Edge detection" },
    params: [
      { key: "strength", kind: "range", label: { tr: "Güç", en: "Strength" }, min: 0.5, max: 4, step: 0.1, default: 1.5 },
      { key: "dark", kind: "toggle", label: { tr: "Beyaz zemin, koyu çizgi", en: "Dark lines on white" }, default: false },
    ],
    apply: (img, p) => px.edges(img, n(p.strength), !!p.dark),
  },
  sketch: {
    name: { tr: "Karakalem", en: "Pencil sketch" },
    params: [
      { key: "softness", kind: "range", label: { tr: "Yumuşaklık", en: "Softness" }, min: 2, max: 40, default: 12 },
      { key: "darkness", kind: "range", label: { tr: "Koyuluk", en: "Darkness" }, min: 0, max: 100, default: 35 },
    ],
    apply: (img, p) => px.sketch(img, n(p.softness), n(p.darkness)),
  },
  halftone: {
    name: { tr: "Yarım ton (nokta)", en: "Halftone" },
    params: [
      { key: "size", kind: "range", label: { tr: "Nokta aralığı", en: "Dot spacing" }, min: 4, max: 40, default: 10, unit: "px" },
      { key: "color", kind: "toggle", label: { tr: "Renkli noktalar", en: "Coloured dots" }, default: false },
    ],
    apply: (img, p) => px.halftone(img, n(p.size), !!p.color),
  },
  pixelate: { name: { tr: "Piksel", en: "Pixelate" }, params: [{ key: "size", kind: "range", label: { tr: "Piksel boyutu", en: "Pixel size" }, min: 2, max: 80, default: 12, unit: "px" }], apply: (img, p) => px.pixelate(img, n(p.size)) },
  colorize: {
    name: { tr: "Renklendir", en: "Colorize" },
    params: [{ key: "color", kind: "color", label: { tr: "Renk", en: "Colour" }, default: "#ff5b1f" }, amount],
    apply: (img, p) => { const o = px.cloneImg(img); px.colorize(img, px.hexToRgb(String(p.color))); return px.mix(o, img, n(p.amount) / 100); },
  },
  vignette: {
    name: { tr: "Vinyet", en: "Vignette" },
    params: [
      { key: "strength", kind: "range", label: { tr: "Koyuluk", en: "Darkness" }, min: 0, max: 100, default: 55, unit: "%" },
      { key: "size", kind: "range", label: { tr: "Açık alan", en: "Clear area" }, min: 0, max: 100, default: 45, unit: "%" },
    ],
    apply: (img, p) => px.vignette(img, n(p.strength) / 100, n(p.size) / 100),
  },
  grain: {
    name: { tr: "Film greni", en: "Film grain" },
    params: [
      { key: "amount", kind: "range", label: { tr: "Miktar", en: "Amount" }, min: 2, max: 80, default: 22 },
      { key: "mono", kind: "toggle", label: { tr: "Renksiz gren", en: "Monochrome grain" }, default: true },
    ],
    apply: (img, p) => px.grain(img, n(p.amount), !!p.mono),
  },
  blur: { name: { tr: "Bulanıklaştır", en: "Blur" }, params: [{ key: "radius", kind: "range", label: { tr: "Yarıçap", en: "Radius" }, min: 1, max: 60, default: 8, unit: "px" }], apply: (img, p) => px.blur(img, n(p.radius)) },
  sharpen: {
    name: { tr: "Keskinleştir", en: "Sharpen" },
    params: [
      { key: "amount", kind: "range", label: { tr: "Miktar", en: "Amount" }, min: 10, max: 300, default: 80, unit: "%" },
      { key: "radius", kind: "range", label: { tr: "Yarıçap", en: "Radius" }, min: 1, max: 6, default: 1, unit: "px" },
    ],
    apply: (img, p) => px.sharpen(img, n(p.amount) / 100, n(p.radius)),
  },
  gamma: { name: { tr: "Gama", en: "Gamma" }, params: [{ key: "gamma", kind: "range", label: { tr: "Gama", en: "Gamma" }, min: 0.2, max: 3, step: 0.05, default: 1.4 }], apply: (img, p) => px.gamma(img, n(p.gamma)) },
  hue: { name: { tr: "Ton kaydır", en: "Hue shift" }, params: [{ key: "degrees", kind: "range", label: { tr: "Açı", en: "Angle" }, min: -180, max: 180, default: 90, unit: "°" }], apply: (img, p) => px.hueRotate(img, n(p.degrees)) },
  solarize: { name: { tr: "Solarize", en: "Solarize" }, params: [{ key: "cutoff", kind: "range", label: { tr: "Eşik", en: "Cutoff" }, min: 0, max: 255, default: 128 }], apply: (img, p) => px.solarize(img, n(p.cutoff)) },
  rgbsplit: { name: { tr: "RGB kayması (glitch)", en: "RGB split (glitch)" }, params: [{ key: "offset", kind: "range", label: { tr: "Kayma", en: "Offset" }, min: 1, max: 60, default: 8, unit: "px" }], apply: (img, p) => px.rgbSplit(img, n(p.offset)) },
  scanlines: {
    name: { tr: "Tarama çizgileri", en: "Scanlines" },
    params: [
      { key: "gap", kind: "range", label: { tr: "Aralık", en: "Gap" }, min: 2, max: 12, default: 3, unit: "px" },
      { key: "strength", kind: "range", label: { tr: "Koyuluk", en: "Darkness" }, min: 5, max: 90, default: 35, unit: "%" },
    ],
    apply: (img, p) => px.scanlines(img, n(p.gap), n(p.strength) / 100),
  },
  vision: {
    name: { tr: "Renk körlüğü", en: "Colour blindness" },
    params: [
      {
        key: "type",
        kind: "choice",
        label: { tr: "Tür", en: "Type" },
        default: "all",
        options: [{ value: "all", label: { tr: "Dördü birden", en: "All four" } }, ...VISIONS.map((v) => ({ value: v, label: VISION_NAMES[v] }))],
      },
    ],
    variants: (p) => (p.type === "all" ? VISIONS : [String(p.type)]),
    apply: (img, _p, variant) => px.colorBlind(img, (variant ?? "deuteranopia") as px.Vision),
  },
  adjust: {
    name: { tr: "Ayarlar", en: "Adjustments" },
    params: (["brightness", "contrast", "saturation", "warmth", "tint", "fade"] as const).map((key) => ({
      key,
      kind: "range" as const,
      label: {
        brightness: { tr: "Parlaklık", en: "Brightness" },
        contrast: { tr: "Kontrast", en: "Contrast" },
        saturation: { tr: "Doygunluk", en: "Saturation" },
        warmth: { tr: "Sıcaklık", en: "Warmth" },
        tint: { tr: "Renk tonu", en: "Tint" },
        fade: { tr: "Soluklaştır", en: "Fade" },
      }[key],
      min: key === "fade" ? 0 : -100,
      max: 100,
      default: 0,
    })),
    apply: (img, p) => px.adjust(img, p as px.Adjust),
  },
} satisfies Record<string, Effect>;

export type EffectId = keyof typeof EFFECTS;
export const effect = (id: EffectId): Effect => EFFECTS[id];

/** Options are flat: { effect, "sepia.amount": 100, ... } so one tool can hold several effects. */
export function effectDefaults(ids: EffectId[]): Values {
  const o: Values = { effect: ids[0] };
  for (const id of ids) for (const p of effect(id).params) o[`${id}.${p.key}`] = p.default;
  return o;
}

export function paramsFor(id: EffectId, options: Values): Values {
  const p: Values = {};
  for (const spec of effect(id).params) p[spec.key] = options[`${id}.${spec.key}`] ?? spec.default;
  return p;
}

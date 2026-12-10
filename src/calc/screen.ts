import { fmt, n, s, t, type Calc } from "./types";

const px = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, min: 0, unit: "px" });
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const NAMED: Record<string, string> = { "16:9": "HD / 4K", "4:3": "SD, iPad", "3:2": "DSLR", "1:1": "Instagram", "21:9": "Ultrawide", "9:16": "Story / Reels", "4:5": "Instagram portre", "16:10": "MacBook", "2:3": "Pinterest" };

export const CALCS = {
  "aspect-ratio": {
    fields: [px("w", "Genişlik", "Width", 1920), px("h", "Yükseklik", "Height", 1080), px("nw", "Yeni genişlik", "New width", 1280)],
    compute: (v, l) => {
      const w = Math.round(n(v, "w")), h = Math.round(n(v, "h"));
      if (!w || !h) return { error: t(l, "Genişlik ve yükseklik gir.", "Enter width and height.") };
      const g = gcd(w, h), r = `${w / g}:${h / g}`;
      return { main: [[t(l, "En-boy oranı", "Aspect ratio"), r], [t(l, "Yeni yükseklik", "New height"), `${fmt((n(v, "nw") * h) / w, l, 2)} px`]], rows: [[t(l, "Ondalık", "Decimal"), `${fmt(w / h, l, 4)} : 1`], [t(l, "Yaygın adı", "Common use"), NAMED[r] ?? "—"], [t(l, "Toplam piksel", "Total pixels"), `${fmt(w * h, l, 0)} (${fmt((w * h) / 1e6, l, 2)} MP)`]] };
    },
  },
  "dpi-calculator": {
    fields: [px("w", "Yatay çözünürlük", "Horizontal resolution", 2560), px("h", "Dikey çözünürlük", "Vertical resolution", 1440), { key: "d", kind: "number", label: { tr: "Ekran köşegeni", en: "Diagonal" }, default: 27, min: 0, step: 0.1, unit: { tr: "inç", en: "in" } }],
    compute: (v, l) => {
      const w = n(v, "w"), h = n(v, "h"), d = n(v, "d"), diag = Math.hypot(w, h), ppi = diag / d;
      const wi = (d * w) / diag, hi = (d * h) / diag;
      return { main: [["PPI", fmt(ppi, l, 1)], [t(l, "Nokta aralığı", "Dot pitch"), `${fmt(25.4 / ppi, l, 4)} mm`]], rows: [[t(l, "Ekran boyutu", "Screen size"), `${fmt(wi * 2.54, l, 1)} × ${fmt(hi * 2.54, l, 1)} cm`], [t(l, "Retina mesafesi (yaklaşık)", "Retina distance (approx.)"), `${fmt(3438 / ppi * 2.54, l, 0)} cm`], [t(l, "Toplam piksel", "Total pixels"), `${fmt((w * h) / 1e6, l, 2)} MP`]] };
    },
  },
  "resolution-calculator": {
    fields: [{ key: "mode", kind: "choice", label: { tr: "Hesapla", en: "Solve for" }, default: "print", options: [{ value: "print", label: { tr: "Baskı boyutu", en: "Print size" } }, { value: "pixels", label: { tr: "Gereken piksel", en: "Pixels needed" } }] }, px("w", "Genişlik (piksel)", "Width (pixels)", 3000), px("h", "Yükseklik (piksel)", "Height (pixels)", 2000), { key: "cw", kind: "number", label: { tr: "Baskı genişliği", en: "Print width" }, default: 20, unit: "cm" }, { key: "ch", kind: "number", label: { tr: "Baskı yüksekliği", en: "Print height" }, default: 30, unit: "cm" }, { key: "dpi", kind: "number", label: { tr: "Çözünürlük", en: "Resolution" }, default: 300, unit: "DPI" }],
    compute: (v, l) => {
      const dpi = n(v, "dpi");
      if (s(v, "mode") === "print") {
        const wcm = (n(v, "w") / dpi) * 2.54, hcm = (n(v, "h") / dpi) * 2.54;
        return { main: [[t(l, "Baskı boyutu", "Print size"), `${fmt(wcm, l, 1)} × ${fmt(hcm, l, 1)} cm`], [t(l, "İnç olarak", "In inches"), `${fmt(wcm / 2.54, l, 2)} × ${fmt(hcm / 2.54, l, 2)} in`]], note: t(l, "Fotoğraf baskısı için 300 DPI, poster için 150 DPI, büyük afiş için 72–100 DPI genellikle yeterlidir.", "300 DPI suits photo prints, 150 DPI posters and 72–100 DPI large banners.") };
      }
      const pw = Math.ceil((n(v, "cw") / 2.54) * dpi), ph = Math.ceil((n(v, "ch") / 2.54) * dpi);
      return { main: [[t(l, "Gereken piksel", "Pixels needed"), `${fmt(pw, l, 0)} × ${fmt(ph, l, 0)} px`], [t(l, "Megapiksel", "Megapixels"), `${fmt((pw * ph) / 1e6, l, 1)} MP`]] };
    },
  },
} satisfies Record<string, Calc>;

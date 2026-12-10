import { fmt, money, n, pct, s, t, type Calc, type Locale } from "./types";

const CUR = { tr: "₺", en: "$" };
const amt = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, min: 0, unit: CUR });
const num = (key: string, tr: string, en: string, d: number, unit?: string | { tr: string; en: string }) => ({ key, kind: "number" as const, label: { tr, en }, default: d, unit });
const per = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, step: 0.01, unit: "%" });
const m = (x: number, l: Locale) => `${money(x, l)} ${CUR[l]}`;

export const CALCS = {
  "percentage-calculator": {
    fields: [{ key: "mode", kind: "choice", label: { tr: "Soru", en: "Question" }, default: "of", options: [{ value: "of", label: { tr: "A'nın %B'si kaç?", en: "What is B% of A?" } }, { value: "is", label: { tr: "A, B'nin yüzde kaçı?", en: "A is what % of B?" } }, { value: "add", label: { tr: "A'ya %B ekle", en: "Add B% to A" } }, { value: "sub", label: { tr: "A'dan %B çıkar", en: "Subtract B% from A" } }, { value: "whole", label: { tr: "%B'si A olan sayı", en: "A is B% of what?" } }] }, num("a", "A", "A", 250), num("b", "B", "B", 18)],
    compute: (v, l) => {
      const a = n(v, "a"), b = n(v, "b");
      const r = { of: (a * b) / 100, is: (a / b) * 100, add: a * (1 + b / 100), sub: a * (1 - b / 100), whole: (a * 100) / b }[s(v, "mode") as "of"];
      return { main: [[t(l, "Sonuç", "Result"), s(v, "mode") === "is" ? pct(r, l, 4) : fmt(r, l, 4)]] };
    },
  },
  "percentage-change": {
    fields: [num("a", "Eski değer", "Old value", 80), num("b", "Yeni değer", "New value", 100)],
    compute: (v, l) => {
      const a = n(v, "a"), b = n(v, "b");
      return { main: [[t(l, "Değişim", "Change"), `${b >= a ? "+" : ""}${pct(((b - a) / Math.abs(a)) * 100, l)}`], [t(l, "Fark", "Difference"), fmt(b - a, l, 4)]], rows: [[t(l, "Yüzde farkı (ortalamaya göre)", "Percentage difference (vs mean)"), pct((Math.abs(b - a) / ((a + b) / 2)) * 100, l)], [t(l, "Oran", "Ratio"), `${fmt(b / a, l, 4)}×`]], note: t(l, "Dikkat: %20 düşüşü geri almak için %25 artış gerekir.", "Note: undoing a 20% fall takes a 25% rise.") };
    },
  },
  "discount-calculator": {
    fields: [amt("price", "Etiket fiyatı", "Original price", 1299.9), per("d1", "İndirim", "Discount", 30), per("d2", "Ek indirim (isteğe bağlı)", "Extra discount (optional)", 0)],
    compute: (v, l) => {
      const p = n(v, "price"), after = p * (1 - n(v, "d1") / 100) * (1 - n(v, "d2") / 100);
      return { main: [[t(l, "İndirimli fiyat", "Sale price"), m(after, l)], [t(l, "Tasarruf", "You save"), m(p - after, l)]], rows: [[t(l, "Toplam indirim oranı", "Total discount"), pct((1 - after / p) * 100, l)]], note: n(v, "d2") > 0 ? t(l, "Art arda indirimler toplanmaz: %30 + %10 = %37 indirim eder, %40 değil.", "Stacked discounts don't add: 30% + 10% is 37% off, not 40%.") : undefined };
    },
  },
  "tip-calculator": {
    fields: [amt("bill", "Hesap", "Bill", 1840), per("tip", "Bahşiş", "Tip", 10), num("people", "Kişi sayısı", "People", 4)],
    compute: (v, l) => {
      const tip = (n(v, "bill") * n(v, "tip")) / 100, total = n(v, "bill") + tip, p = Math.max(1, n(v, "people"));
      return { main: [[t(l, "Kişi başı", "Per person"), m(total / p, l)], [t(l, "Toplam", "Total"), m(total, l)]], rows: [[t(l, "Bahşiş", "Tip"), m(tip, l)], [t(l, "Kişi başı bahşiş", "Tip per person"), m(tip / p, l)]] };
    },
  },
  "split-bill": {
    fields: [amt("bill", "Toplam hesap", "Total bill", 2450), num("people", "Kişi sayısı", "People", 5), per("service", "Servis / bahşiş", "Service / tip", 0), { key: "round", kind: "choice", label: { tr: "Yuvarla", en: "Round up to" }, default: "1", options: [{ value: "0.01", label: { tr: "Kuruş", en: "Cent" } }, { value: "1", label: "1" }, { value: "5", label: "5" }, { value: "10", label: "10" }] }],
    compute: (v, l) => {
      const total = n(v, "bill") * (1 + n(v, "service") / 100), p = Math.max(1, Math.round(n(v, "people"))), r = Number(s(v, "round"));
      const each = Math.ceil(total / p / r - 1e-9) * r;
      return { main: [[t(l, "Kişi başı", "Each pays"), m(each, l)], [t(l, "Toplam", "Total"), m(total, l)]], rows: [[t(l, "Yuvarlamadan artan", "Left over after rounding"), m(each * p - total, l)]] };
    },
  },
  "unit-price": {
    fields: [amt("p1", "A ürünü fiyatı", "Price A", 89.9), num("q1", "A miktarı", "Amount A", 750, { tr: "g / ml / adet", en: "g / ml / pcs" }), amt("p2", "B ürünü fiyatı", "Price B", 139.5), num("q2", "B miktarı", "Amount B", 1250, { tr: "g / ml / adet", en: "g / ml / pcs" })],
    compute: (v, l) => {
      const a = n(v, "p1") / n(v, "q1"), b = n(v, "p2") / n(v, "q2");
      const best = a <= b ? "A" : "B";
      return { main: [[t(l, "Daha ucuz", "Better value"), best], [t(l, "Fark", "Saving"), pct((Math.abs(a - b) / Math.max(a, b)) * 100, l)]], rows: [[t(l, "A birim fiyatı (1000 birim)", "A per 1000 units"), m(a * 1000, l)], [t(l, "B birim fiyatı (1000 birim)", "B per 1000 units"), m(b * 1000, l)]] };
    },
  },
  "fuel-cost-calculator": {
    fields: [num("km", "Mesafe", "Distance", 450, "km"), num("cons", "Ortalama tüketim", "Fuel consumption", 6.5, "L/100 km"), amt("price", "Yakıt litre fiyatı", "Fuel price per litre", 47.5), num("people", "Kişi sayısı", "People sharing", 1), { key: "trip", kind: "toggle", label: { tr: "Gidiş-dönüş", en: "Round trip" }, default: false }],
    compute: (v, l) => {
      const km = n(v, "km") * (v.trip ? 2 : 1), litres = (km * n(v, "cons")) / 100, cost = litres * n(v, "price");
      return { main: [[t(l, "Yakıt maliyeti", "Fuel cost"), m(cost, l)], [t(l, "Kişi başı", "Per person"), m(cost / Math.max(1, n(v, "people")), l)]], rows: [[t(l, "Gereken yakıt", "Fuel needed"), `${fmt(litres, l, 1)} L`], [t(l, "Km başına", "Per km"), m(cost / km, l)]] };
    },
  },
  "electricity-cost-calculator": {
    fields: [num("w", "Cihaz gücü", "Power", 1500, "W"), num("h", "Günlük kullanım", "Use per day", 3, { tr: "saat", en: "hours" }), amt("price", "kWh fiyatı", "Price per kWh", 2.6), num("days", "Gün sayısı", "Days", 30)],
    compute: (v, l) => {
      const kwh = (n(v, "w") / 1000) * n(v, "h") * n(v, "days");
      return { main: [[t(l, "Maliyet", "Cost"), m(kwh * n(v, "price"), l)], [t(l, "Tüketim", "Energy"), `${fmt(kwh, l, 2)} kWh`]], rows: [[t(l, "Günlük", "Per day"), m((kwh * n(v, "price")) / n(v, "days"), l)], [t(l, "Yıllık (aynı kullanımla)", "Yearly at this rate"), m((kwh * n(v, "price") * 365) / n(v, "days"), l)]] };
    },
  },
  "final-grade-calculator": {
    fields: [{ key: "cur", kind: "number", label: { tr: "Şu anki ortalama (vize vb.)", en: "Current grade" }, default: 55, min: 0, max: 100 }, { key: "w", kind: "number", label: { tr: "Finalin ağırlığı", en: "Final exam weight" }, default: 60, min: 1, max: 100, unit: "%" }, { key: "goal", kind: "number", label: { tr: "Hedef geçme notu", en: "Target grade" }, default: 50, min: 0, max: 100 }],
    compute: (v, l) => {
      const w = n(v, "w") / 100, need = (n(v, "goal") - n(v, "cur") * (1 - w)) / w;
      return {
        main: [[t(l, "Finalden gereken not", "Needed on the final"), need <= 0 ? t(l, "Zaten geçtin", "Already there") : fmt(need, l, 1)], [t(l, "Durum", "Status"), need > 100 ? t(l, "100 bile yetmiyor", "Not reachable even with 100") : need <= 0 ? "✓" : t(l, "Ulaşılabilir", "Reachable")]],
        rows: [50, 70, 85, 100].map((x) => [t(l, `Finalden ${x} alırsan`, `If you score ${x}`), fmt(n(v, "cur") * (1 - w) + x * w, l, 1)] as [string, string]),
      };
    },
  },
  "time-to-decimal": {
    fields: [{ key: "x", kind: "text", label: { tr: "Süre (7:45, 7s 45dk ya da 7,75)", en: "Duration (7:45, 7h 45m or 7.75)" }, default: "7:45", mono: true }, { key: "rate", kind: "number", label: { tr: "Saatlik ücret (isteğe bağlı)", en: "Hourly rate (optional)" }, default: 0, min: 0 }],
    compute: (v, l) => {
      const x = s(v, "x").trim().toLowerCase().replace(",", ".");
      let h: number;
      const hm = /^(\d+):(\d{1,2})(?::(\d{1,2}))?$/.exec(x), parts = /^(?:(\d+(?:\.\d+)?)\s*(?:s|sa|saat|h|hr|hours?))?\s*(?:(\d+)\s*(?:dk|m|min|dakika))?$/.exec(x);
      if (hm) h = +hm[1] + +hm[2] / 60 + +(hm[3] ?? 0) / 3600;
      else if (/^\d+(\.\d+)?$/.test(x)) h = +x;
      else if (parts && (parts[1] || parts[2])) h = +(parts[1] ?? 0) + +(parts[2] ?? 0) / 60;
      else return { error: t(l, "Süre anlaşılamadı. Örnek: 7:45 ya da 7s 45dk", "Could not read the duration. Example: 7:45 or 7h 45m") };
      const mins = Math.round(h * 60);
      return {
        main: [[t(l, "Ondalık saat", "Decimal hours"), fmt(h, l, 4)], [t(l, "Saat:dakika", "Hours:minutes"), `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}`]],
        rows: [[t(l, "Dakika", "Minutes"), fmt(h * 60, l, 2)], [t(l, "Saniye", "Seconds"), fmt(h * 3600, l, 0)], ...(n(v, "rate") > 0 ? [[t(l, "Ücret", "Pay"), fmt(h * n(v, "rate"), l, 2)] as [string, string]] : [])],
      };
    },
  },
  "paint-calculator": {
    fields: [{ key: "len", kind: "number", label: { tr: "Oda uzunluğu", en: "Room length" }, default: 4, min: 0, unit: "m" }, { key: "wid", kind: "number", label: { tr: "Oda genişliği", en: "Room width" }, default: 3.5, min: 0, unit: "m" }, { key: "h", kind: "number", label: { tr: "Tavan yüksekliği", en: "Ceiling height" }, default: 2.7, min: 0, unit: "m" }, { key: "doors", kind: "number", label: { tr: "Kapı sayısı", en: "Doors" }, default: 1, min: 0 }, { key: "wins", kind: "number", label: { tr: "Pencere sayısı", en: "Windows" }, default: 2, min: 0 }, { key: "coats", kind: "number", label: { tr: "Kat sayısı", en: "Coats" }, default: 2, min: 1 }, { key: "cov", kind: "number", label: { tr: "Boyanın verimi", en: "Paint coverage" }, default: 10, min: 1, unit: "m²/L" }, { key: "ceil", kind: "toggle", label: { tr: "Tavanı da boya", en: "Include ceiling" }, default: false }],
    compute: (v, l) => {
      const walls = 2 * (n(v, "len") + n(v, "wid")) * n(v, "h") - n(v, "doors") * 1.9 - n(v, "wins") * 1.5;
      const area = Math.max(0, walls) + (v.ceil ? n(v, "len") * n(v, "wid") : 0), litres = (area * n(v, "coats")) / n(v, "cov");
      return { main: [[t(l, "Gereken boya", "Paint needed"), `${fmt(litres, l, 1)} L`], [t(l, "Boyanacak alan", "Area to paint"), `${fmt(area, l, 1)} m²`]], rows: [[t(l, "2,5 L kutu", "2.5 L tins"), fmt(Math.ceil(litres / 2.5), l, 0)], [t(l, "7,5 L kova", "7.5 L buckets"), fmt(Math.ceil(litres / 7.5), l, 0)], [t(l, "%10 payla", "With 10% spare"), `${fmt(litres * 1.1, l, 1)} L`]], note: t(l, "Kapı 1,9 m², pencere 1,5 m² sayılır. Verim için boya kutusundaki m²/L değerini kullan.", "A door counts as 1.9 m² and a window 1.5 m². Use the m²/L figure on your tin for coverage.") };
    },
  },
  "tile-calculator": {
    fields: [{ key: "area", kind: "number", label: { tr: "Döşenecek alan", en: "Area to cover" }, default: 12, min: 0, unit: "m²" }, { key: "tw", kind: "number", label: { tr: "Fayans eni", en: "Tile width" }, default: 60, min: 1, unit: "cm" }, { key: "th", kind: "number", label: { tr: "Fayans boyu", en: "Tile length" }, default: 60, min: 1, unit: "cm" }, { key: "gap", kind: "number", label: { tr: "Derz aralığı", en: "Grout gap" }, default: 2, min: 0, unit: "mm" }, { key: "waste", kind: "number", label: { tr: "Fire payı", en: "Waste allowance" }, default: 10, min: 0, unit: "%" }, { key: "box", kind: "number", label: { tr: "Kutudaki adet", en: "Tiles per box" }, default: 4, min: 1 }],
    compute: (v, l) => {
      const g = n(v, "gap") / 10, tileM2 = ((n(v, "tw") + g) * (n(v, "th") + g)) / 1e4;
      const raw = n(v, "area") / tileM2, total = Math.ceil(raw * (1 + n(v, "waste") / 100)), boxes = Math.ceil(total / n(v, "box"));
      return { main: [[t(l, "Gereken fayans", "Tiles needed"), fmt(total, l, 0)], [t(l, "Kutu", "Boxes"), fmt(boxes, l, 0)]], rows: [[t(l, "Firesiz", "Without waste"), fmt(Math.ceil(raw), l, 0)], [t(l, "Bir fayansın alanı (derzle)", "Area per tile (with grout)"), `${fmt(tileM2, l, 4)} m²`], [t(l, "Alınacak toplam alan", "Total area bought"), `${fmt((boxes * n(v, "box") * n(v, "tw") * n(v, "th")) / 1e4, l, 2)} m²`]], note: t(l, "Düz döşemede %5–10, çapraz döşemede %15 fire payı önerilir.", "Allow 5–10% waste for straight laying and about 15% for diagonal.") };
    },
  },
  "fuel-consumption": {
    fields: [{ key: "km", kind: "number", label: { tr: "Gidilen yol", en: "Distance driven" }, default: 520, min: 0, unit: "km" }, { key: "l", kind: "number", label: { tr: "Harcanan yakıt", en: "Fuel used" }, default: 34, min: 0, unit: "L" }, { key: "price", kind: "number", label: { tr: "Litre fiyatı (isteğe bağlı)", en: "Price per litre (optional)" }, default: 0, min: 0 }],
    compute: (v, l) => {
      const km = n(v, "km"), lit = n(v, "l");
      if (!km || !lit) return { error: t(l, "Yol ve yakıt miktarını gir.", "Enter distance and fuel used.") };
      const per100 = (lit / km) * 100;
      return { main: [["L/100 km", fmt(per100, l, 2)], ["km/L", fmt(km / lit, l, 2)]], rows: [["mpg (US)", fmt(235.215 / per100, l, 1)], ["mpg (UK)", fmt(282.481 / per100, l, 1)], ...(n(v, "price") > 0 ? [[t(l, "Km başına maliyet", "Cost per km"), fmt((lit * n(v, "price")) / km, l, 2)] as [string, string], [t(l, "100 km maliyeti", "Cost per 100 km"), fmt(per100 * n(v, "price"), l, 2)] as [string, string]] : [])], note: t(l, "Doğru ölçüm için depoyu tam doldur, kilometreyi sıfırla ve bir sonraki tam doldurmada alınan litreyi gir.", "For accuracy, fill the tank, reset the trip meter and enter the litres at the next full fill.") };
    },
  },
} satisfies Record<string, Calc>;

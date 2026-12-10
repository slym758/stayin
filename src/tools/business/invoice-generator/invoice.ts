import { parseAmount } from "../vat-calculator/vat";

/** Numbers are kept as typed ("12,5") so half-typed values are not lost; they are parsed for totals. */
export interface Line { description: string; quantity: number | string; price: number | string; vat: number | string; date?: string; code?: string }

export const toNum = (v: number | string) => (typeof v === "number" ? v : parseAmount(v) || 0);

export interface Invoice {
  number: string;
  date: string;
  due: string;
  currency: string;
  seller: string;
  buyer: string;
  lines: Line[];
  notes: string;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Per-line rounding, VAT grouped by rate, as on a printed invoice. */
export function totals(lines: Line[]) {
  const byRate = new Map<number, { base: number; tax: number }>();
  let subtotal = 0;
  for (const l of lines) {
    const base = round2(toNum(l.quantity) * toNum(l.price));
    const rate = toNum(l.vat);
    subtotal += base;
    const g = byRate.get(rate) ?? { base: 0, tax: 0 };
    g.base = round2(g.base + base);
    g.tax = round2(g.base * (rate / 100));
    byRate.set(rate, g);
  }
  const vat = [...byRate.entries()].filter(([rate]) => rate > 0).sort((a, b) => a[0] - b[0]).map(([rate, g]) => ({ rate, ...g }));
  const taxTotal = round2(vat.reduce((s, v) => s + v.tax, 0));
  return { subtotal: round2(subtotal), vat, taxTotal, total: round2(subtotal + taxTotal) };
}

/** Declarative calculators: a list of inputs and a pure compute function. One definition drives the page and the tests. */

export type L = { tr: string; en: string };
export type Locale = "tr" | "en";

export type Field =
  | { key: string; kind: "number"; label: L; default: number; min?: number; max?: number; step?: number; unit?: L | string; hint?: L }
  | { key: string; kind: "choice"; label: L; default: string; options: { value: string; label: L | string }[] }
  | { key: string; kind: "date"; label: L; default: string /* "today", "today+30" or YYYY-MM-DD */ }
  | { key: string; kind: "time"; label: L; default: string }
  | { key: string; kind: "text"; label: L; default: string; mono?: boolean; area?: boolean }
  | { key: string; kind: "toggle"; label: L; default: boolean };

export type Values = Record<string, number | string | boolean>;

export interface Result {
  /** The headline number(s). */
  main?: [string, string][];
  rows?: [string, string][];
  /** Optional simple table (e.g. an amortisation schedule). */
  table?: { head: string[]; rows: string[][] };
  note?: string;
  error?: string;
}

export interface Calc {
  fields: Field[];
  compute: (v: Values, locale: Locale) => Result;
}

export const n = (v: Values, k: string) => Number(v[k]);
export const s = (v: Values, k: string) => String(v[k]);
export const t = (locale: Locale, tr: string, en: string) => (locale === "tr" ? tr : en);

export const fmt = (x: number, locale: Locale, max = 2, min = 0) =>
  Number.isFinite(x) ? x.toLocaleString(locale === "tr" ? "tr-TR" : "en-US", { maximumFractionDigits: max, minimumFractionDigits: min }) : "—";
export const money = (x: number, locale: Locale) => fmt(x, locale, 2, 2);
export const pct = (x: number, locale: Locale, max = 2) => `${locale === "tr" ? "%" : ""}${fmt(x, locale, max)}${locale === "tr" ? "" : "%"}`;

export function resolveDate(d: string): string {
  const m = d.match(/^today([+-]\d+)?$/);
  if (!m) return d;
  const x = new Date();
  x.setDate(x.getDate() + Number(m[1] ?? 0));
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
}
export function defaults(c: Calc): Values {
  return Object.fromEntries(c.fields.map((f) => [f.key, f.kind === "date" ? resolveDate(f.default) : f.default]));
}

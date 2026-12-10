/** Find and mask personal data in plain text. Turkish identifiers are validated, not just pattern-matched. */

export type Kind = "email" | "phone" | "tckn" | "iban" | "card" | "ip" | "url" | "date";

/** T.C. kimlik no: 11 digits, first non-zero, two check digits. */
export function validTckn(s: string): boolean {
  if (!/^[1-9]\d{10}$/.test(s)) return false;
  const d = [...s].map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8], even = d[1] + d[3] + d[5] + d[7];
  return (((odd * 7 - even) % 10) + 10) % 10 === d[9] && d.slice(0, 10).reduce((a, b) => a + b, 0) % 10 === d[10];
}

export function luhn(s: string): boolean {
  const d = s.replace(/\D/g, "");
  if (d.length < 13 || d.length > 19) return false;
  let sum = 0;
  for (let i = 0; i < d.length; i++) { let x = Number(d[d.length - 1 - i]); if (i % 2) { x *= 2; if (x > 9) x -= 9; } sum += x; }
  return sum % 10 === 0;
}

/** IBAN mod-97 check (ISO 13616). */
export function validIban(s: string): boolean {
  const v = s.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(v)) return false;
  const r = (v.slice(4) + v.slice(0, 4)).replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let m = 0;
  for (const ch of r) m = (m * 10 + Number(ch)) % 97;
  return m === 1;
}

const RX: Record<Kind, RegExp> = {
  email: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
  url: /\bhttps?:\/\/[^\s<>"')]+/g,
  iban: /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]){10,30}\b/g,
  card: /\b(?:\d[ -]?){12,18}\d\b/g,
  tckn: /\b[1-9]\d{10}\b/g,
  phone: /(?:\+\d{1,3}[\s.-]?)?(?:\(?0?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{2}[\s.-]?\d{2}\b/g,
  ip: /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g,
  date: /\b(?:\d{1,2}[./-]\d{1,2}[./-](?:19|20)\d{2}|(?:19|20)\d{2}-\d{2}-\d{2})\b/g,
};
const CHECK: Partial<Record<Kind, (m: string) => boolean>> = { tckn: validTckn, card: luhn, iban: validIban };
/** Order matters: longer, more specific patterns claim their text first. */
const ORDER: Kind[] = ["email", "url", "iban", "card", "tckn", "phone", "ip", "date"];

export interface Hit { kind: Kind; start: number; end: number; text: string }

export function findPII(text: string, kinds: Kind[]): Hit[] {
  const hits: Hit[] = [];
  const taken = (a: number, b: number) => hits.some((h) => a < h.end && b > h.start);
  for (const kind of ORDER) {
    if (!kinds.includes(kind)) continue;
    for (const m of text.matchAll(RX[kind])) {
      const s = m.index!, e = s + m[0].length;
      if (taken(s, e)) continue;
      if (/\d/.test(text[s - 1] ?? "") || /\d/.test(text[e] ?? "")) continue; // part of a longer number
      if (CHECK[kind] && !CHECK[kind]!(m[0].replace(/[\s-]/g, ""))) continue;
      hits.push({ kind, start: s, end: e, text: m[0] });
    }
  }
  return hits.sort((a, b) => a.start - b.start);
}

export type Style = "block" | "label" | "partial";
const LABEL: Record<Kind, { tr: string; en: string }> = { email: { tr: "E-POSTA", en: "EMAIL" }, phone: { tr: "TELEFON", en: "PHONE" }, tckn: { tr: "TCKN", en: "ID NUMBER" }, iban: { tr: "IBAN", en: "IBAN" }, card: { tr: "KART", en: "CARD" }, ip: { tr: "IP", en: "IP" }, url: { tr: "BAĞLANTI", en: "LINK" }, date: { tr: "TARİH", en: "DATE" } };

function partial(h: Hit): string {
  const t = h.text;
  if (h.kind === "email") { const [u, d] = t.split("@"); return `${u[0]}${"*".repeat(Math.max(2, u.length - 1))}@${d}`; }
  // keep the last 4 letters/digits, mask the rest, leave separators in place
  let left = (t.match(/[A-Za-z0-9]/g) ?? []).length;
  return t.replace(/[A-Za-z0-9]/g, (ch) => (left-- <= 4 ? ch : "*"));
}

export function redact(text: string, hits: Hit[], style: Style, locale: "tr" | "en"): string {
  let out = "", at = 0;
  for (const h of hits) {
    out += text.slice(at, h.start);
    out += style === "block" ? "█".repeat(Math.min(h.text.length, 12)) : style === "label" ? `[${LABEL[h.kind][locale]}]` : partial(h);
    at = h.end;
  }
  return out + text.slice(at);
}

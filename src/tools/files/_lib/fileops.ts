/** Pure helpers for file tools. */

/** Classic hex dump: offset, 16 hex bytes, ASCII. */
export function hexDump(bytes: Uint8Array, offset = 0, width = 16): string {
  const lines: string[] = [];
  for (let i = 0; i < bytes.length; i += width) {
    const row = bytes.subarray(i, i + width);
    const hex = Array.from(row, (b) => b.toString(16).padStart(2, "0")).join(" ").padEnd(width * 3 - 1);
    const ascii = Array.from(row, (b) => (b >= 0x20 && b < 0x7f ? String.fromCharCode(b) : ".")).join("");
    lines.push(`${(offset + i).toString(16).padStart(8, "0")}  ${hex}  ${ascii}`);
  }
  return lines.join("\n");
}

/** Positions of `needle` (hex like "50 4b" or text) in bytes. */
export function findBytes(bytes: Uint8Array, needle: Uint8Array, limit = 200): number[] {
  const out: number[] = [];
  if (!needle.length) return out;
  outer: for (let i = 0; i <= bytes.length - needle.length && out.length < limit; i++) {
    for (let j = 0; j < needle.length; j++) if (bytes[i + j] !== needle[j]) continue outer;
    out.push(i);
  }
  return out;
}

export function parseNeedle(q: string): Uint8Array {
  const hex = q.replace(/\s+/g, "");
  if (/^(?:0x)?[0-9a-f]+$/i.test(hex) && hex.replace(/^0x/i, "").length % 2 === 0 && /\s|^0x/i.test(q.trim()) ) {
    const h = hex.replace(/^0x/i, "");
    return Uint8Array.from(h.match(/../g)!, (x) => parseInt(x, 16));
  }
  return new TextEncoder().encode(q);
}

export interface RenameRule { pattern: string; find: string; replace: string; start: number; pad: number; case: "keep" | "lower" | "upper"; slug: boolean }

const TR: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", Ç: "C", Ğ: "G", İ: "I", Ö: "O", Ş: "S", Ü: "U" };

/**
 * New name from a pattern: {name} original base name, {n} counter, {ext} extension,
 * {date} file's modified date (YYYY-MM-DD). Then find/replace, case and slug clean-up.
 */
export function renameOne(name: string, index: number, modified: number, r: RenameRule): string {
  const dot = name.lastIndexOf(".");
  const base = dot > 0 ? name.slice(0, dot) : name, ext = dot > 0 ? name.slice(dot + 1) : "";
  const d = new Date(modified);
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  let out = (r.pattern || "{name}")
    .replace(/\{name\}/g, base)
    .replace(/\{n\}/g, String(r.start + index).padStart(r.pad, "0"))
    .replace(/\{date\}/g, date)
    .replace(/\{ext\}/g, ext);
  if (r.find) out = out.split(r.find).join(r.replace);
  if (r.slug) out = out.replace(/[çğıöşüÇĞİÖŞÜ]/g, (c) => TR[c]).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w.-]+/g, "-").replace(/-{2,}/g, "-").replace(/^-|-$/g, "");
  if (r.case === "lower") out = out.toLocaleLowerCase("tr");
  if (r.case === "upper") out = out.toLocaleUpperCase("tr");
  const hasExt = /\{ext\}/.test(r.pattern);
  return (out || "file") + (ext && !hasExt ? `.${r.case === "upper" ? ext.toUpperCase() : ext.toLowerCase()}` : "");
}

/** Make names unique by adding " (2)", " (3)"… before the extension. */
export function uniqueNames(names: string[]): string[] {
  const seen = new Map<string, number>();
  return names.map((n) => {
    const k = n.toLowerCase();
    const c = seen.get(k) ?? 0;
    seen.set(k, c + 1);
    if (!c) return n;
    const dot = n.lastIndexOf(".");
    return dot > 0 ? `${n.slice(0, dot)} (${c + 1})${n.slice(dot)}` : `${n} (${c + 1})`;
  });
}

/** First differing byte offset between two buffers, or -1 if equal; also counts differing bytes in the common part. */
export function compareBytes(a: Uint8Array, b: Uint8Array): { first: number; diff: number } {
  const n = Math.min(a.length, b.length);
  let first = -1, diff = 0;
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) { if (first < 0) first = i; diff++; }
  if (first < 0 && a.length !== b.length) first = n;
  return { first, diff: diff + Math.abs(a.length - b.length) };
}

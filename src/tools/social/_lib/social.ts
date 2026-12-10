/** Text helpers for social posts. Lengths count code points, like most platforms. */

export const BRAILLE_BLANK = "\u2800";

/** Keep blank lines and leading spaces in Instagram/LinkedIn captions, which collapse them otherwise. */
export function keepLineBreaks(text: string, filler = BRAILLE_BLANK): string {
  return text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .map((l) => (l === "" ? filler : l.replace(/^ +/, (m) => "\u00a0".repeat(m.length))))
    .join("\n")
    .replace(new RegExp(`^(?:${filler}\\n)+|(?:\\n${filler})+$`, "g"), "");
}

export interface HashtagOptions { style: "lower" | "camel" | "keep"; prefix: boolean; dedupe: boolean; max: number; sep: "space" | "line" }

/** Turn words or messy tags into clean hashtags: Turkish letters kept, punctuation removed. */
export function formatHashtags(input: string, o: HashtagOptions, locale = "tr"): string[] {
  const parts = input.split(/[\s,;]+|(?=#)/).map((p) => p.replace(/^#+/, "").replace(/[^\p{L}\p{N}_]/gu, "")).filter(Boolean);
  const tags = parts.map((p) => {
    if (o.style === "lower") return p.toLocaleLowerCase(locale);
    if (o.style === "camel") return p.charAt(0).toLocaleUpperCase(locale) + p.slice(1);
    return p;
  });
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of tags) {
    const k = t.toLocaleLowerCase(locale);
    if (o.dedupe && seen.has(k)) continue;
    seen.add(k);
    out.push((o.prefix ? "#" : "") + t);
    if (o.max && out.length >= o.max) break;
  }
  return out;
}

const len = (s: string) => [...s].length;

/**
 * Split long text into posts of at most `limit` characters, breaking at paragraph, then
 * sentence, then word boundaries. Numbering ("1/5") is reserved inside the limit.
 */
export function splitThread(text: string, limit: number, numbering: "none" | "slash" | "emoji"): string[] {
  const clean = text.replace(/\r\n?/g, "\n").trim();
  if (!clean) return [];
  const reserve = numbering === "none" ? 0 : 8; // " 99/99" or " 🧵 99/99"
  const max = Math.max(20, limit - reserve);
  const chunks: string[] = [];
  const pieces = clean.split(/\n{2,}/).flatMap((para) => para.match(/[^.!?…]+(?:[.!?…]+|$)\s*/g) ?? [para]);
  let cur = "";
  const push = () => { if (cur.trim()) chunks.push(cur.trim()); cur = ""; };
  for (const raw of pieces) {
    const piece = raw.trim();
    if (!piece) continue;
    const joined = cur ? `${cur} ${piece}` : piece;
    if (len(joined) <= max) { cur = joined; continue; }
    push();
    if (len(piece) <= max) { cur = piece; continue; }
    for (const word of piece.split(/\s+/)) {
      const j = cur ? `${cur} ${word}` : word;
      if (len(j) <= max) cur = j;
      else if (len(word) > max) { push(); const cps = [...word]; for (let i = 0; i < cps.length; i += max) chunks.push(cps.slice(i, i + max).join("")); }
      else { push(); cur = word; }
    }
  }
  push();
  const n = chunks.length;
  if (numbering === "none" || n === 1) return chunks;
  return chunks.map((c, i) => `${c} ${numbering === "emoji" && i === 0 ? "🧵 " : ""}${i + 1}/${n}`);
}

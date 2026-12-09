export type CaseMode = "upper" | "lower" | "title" | "sentence" | "camel" | "snake" | "kebab";

const words = (s: string) => s.normalize("NFC").split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** Locale matters: Turkish "i" → "İ", "I" → "ı". */
export function convertCase(text: string, mode: CaseMode, locale: string): string {
  const up = (s: string) => s.toLocaleUpperCase(locale);
  const low = (s: string) => s.toLocaleLowerCase(locale);
  const cap = (w: string) => up(w.charAt(0)) + low(w.slice(1));
  switch (mode) {
    case "upper": return up(text);
    case "lower": return low(text);
    case "title": return text.replace(/\p{L}[\p{L}\p{N}'’]*/gu, cap);
    case "sentence": return low(text).replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, p: string, c: string) => p + up(c));
    case "camel": return text.split("\n").map((l) => words(l).map((w, i) => (i ? cap(w) : low(w))).join("")).join("\n");
    case "snake": return text.split("\n").map((l) => words(l).map(low).join("_")).join("\n");
    case "kebab": return text.split("\n").map((l) => words(l).map(low).join("-")).join("\n");
  }
}

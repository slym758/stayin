import type { Op, Values } from "./types";

const L = (tr: string, en: string) => ({ tr, en });
const lines = (t: string) => t.split(/\r?\n/);
const b = (p: Values, k: string) => p[k] === true;

const uniqueSorted = (items: string[], p: Values, locale: string) => {
  let out = b(p, "unique") ? [...new Set(items)] : items;
  if (b(p, "sort")) out = [...out].sort(new Intl.Collator(locale, { numeric: true, sensitivity: "base" }).compare);
  return out.join("\n");
};
const listParams = [
  { key: "unique", kind: "toggle" as const, label: L("Tekrarları çıkar", "Remove duplicates"), default: true },
  { key: "sort", kind: "toggle" as const, label: L("Sırala", "Sort"), default: false },
];
const extractor = (re: RegExp, sample: { tr: string; en: string }, clean = (s: string) => s): Op => ({
  params: listParams,
  sample,
  fn: (t, p, locale) => uniqueSorted([...t.matchAll(re)].map((m) => clean(m[0])), p, locale),
});

/* ---------- words & cases ---------- */

const words = (s: string) =>
  s
    .normalize("NFC")
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

export type Case = "camel" | "pascal" | "snake" | "kebab" | "constant" | "dot" | "path" | "lower" | "upper" | "title" | "sentence";

export function toCase(text: string, mode: Case, locale = "en"): string {
  const up = (s: string) => s.toLocaleUpperCase(locale);
  const low = (s: string) => s.toLocaleLowerCase(locale);
  const cap = (w: string) => up(w.charAt(0)) + low(w.slice(1));
  const per = (f: (ws: string[]) => string) => lines(text).map((l) => f(words(l))).join("\n");
  switch (mode) {
    case "upper": return up(text);
    case "lower": return low(text);
    case "title": return text.replace(/\p{L}[\p{L}\p{N}'’]*/gu, cap);
    case "sentence": return low(text).replace(/(^\s*|[.!?…]\s+)(\p{L})/gu, (_, p: string, c: string) => p + up(c));
    case "camel": return per((ws) => ws.map((w, i) => (i ? cap(w) : low(w))).join(""));
    case "pascal": return per((ws) => ws.map(cap).join(""));
    case "snake": return per((ws) => ws.map(low).join("_"));
    case "kebab": return per((ws) => ws.map(low).join("-"));
    case "constant": return per((ws) => ws.map(up).join("_"));
    case "dot": return per((ws) => ws.map(low).join("."));
    case "path": return per((ws) => ws.map(low).join("/"));
  }
}
const caseOp = (mode: Case): Op => ({
  sample: L("Kullanıcı adı ve şifre\nsonSiparişTarihi\nHTTPİstekSayısı", "user name and password\nlastOrderDate\nHTTPRequestCount"),
  fn: (t, _p, locale) => toCase(t, mode, locale),
});

const TR_MAP: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", Ç: "c", Ğ: "g", Ö: "o", Ş: "s", Ü: "u", ß: "ss", æ: "ae", ø: "o", å: "a", œ: "oe", ł: "l", đ: "d" };
export function slugify(text: string, sep = "-", lower = true): string {
  return lines(text)
    .map((l) => {
      let s = l.replace(/[çğıİöşüÇĞÖŞÜßæøåœłđ]/g, (c) => TR_MAP[c]).normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
      if (lower) s = s.toLowerCase();
      return s.replace(/['’]/g, "").replace(/[^A-Za-z0-9]+/g, sep).replace(new RegExp(`^\\${sep}+|\\${sep}+$`, "g"), "");
    })
    .join("\n");
}

/* ---------- fancy unicode ---------- */

const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const a = "abcdefghijklmnopqrstuvwxyz";
const D = "0123456789";
/** Builds a style from the code point of its "A", "a" and "0" in the Mathematical Alphanumeric block. */
const math = (upper: number, lower: number, digit?: number, holes: Record<string, string> = {}) => {
  const m: Record<string, string> = {};
  [...A].forEach((c, i) => (m[c] = holes[c] ?? String.fromCodePoint(upper + i)));
  [...a].forEach((c, i) => (m[c] = holes[c] ?? String.fromCodePoint(lower + i)));
  if (digit) [...D].forEach((c, i) => (m[c] = String.fromCodePoint(digit + i)));
  return m;
};
const fromStrings = (up: string, low: string, dig = "") => {
  const m: Record<string, string> = {};
  const U = [...up], l = [...low], d = [...dig];
  [...A].forEach((c, i) => U[i] && (m[c] = U[i]));
  [...a].forEach((c, i) => l[i] && (m[c] = l[i]));
  [...D].forEach((c, i) => d[i] && (m[c] = d[i]));
  return m;
};
const combining = (mark: string) => (t: string) => [...t].map((c) => (/\s/.test(c) ? c : c + mark)).join("");

export const FANCY: Record<string, { name: { tr: string; en: string }; map?: Record<string, string>; fn?: (t: string) => string }> = {
  bold: { name: L("Kalın", "Bold"), map: math(0x1d400, 0x1d41a, 0x1d7ce) },
  italic: { name: L("İtalik", "Italic"), map: math(0x1d434, 0x1d44e, undefined, { h: "ℎ" }) },
  boldItalic: { name: L("Kalın italik", "Bold italic"), map: math(0x1d468, 0x1d482) },
  script: { name: L("El yazısı", "Script"), map: math(0x1d49c, 0x1d4b6, undefined, { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ", e: "ℯ", g: "ℊ", o: "ℴ" }) },
  boldScript: { name: L("Kalın el yazısı", "Bold script"), map: math(0x1d4d0, 0x1d4ea) },
  fraktur: { name: L("Gotik", "Fraktur"), map: math(0x1d504, 0x1d51e, undefined, { C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ" }) },
  boldFraktur: { name: L("Kalın gotik", "Bold fraktur"), map: math(0x1d56c, 0x1d586) },
  double: { name: L("Çift çizgili", "Double-struck"), map: math(0x1d538, 0x1d552, 0x1d7d8, { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" }) },
  sans: { name: L("Sans", "Sans"), map: math(0x1d5a0, 0x1d5ba, 0x1d7e2) },
  sansBold: { name: L("Sans kalın", "Sans bold"), map: math(0x1d5d4, 0x1d5ee, 0x1d7ec) },
  sansItalic: { name: L("Sans italik", "Sans italic"), map: math(0x1d608, 0x1d622) },
  sansBoldItalic: { name: L("Sans kalın italik", "Sans bold italic"), map: math(0x1d63c, 0x1d656) },
  mono: { name: L("Daktilo", "Monospace"), map: math(0x1d670, 0x1d68a, 0x1d7f6) },
  circled: { name: L("Daire içinde", "Circled"), map: fromStrings("ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ", "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ", "⓪①②③④⑤⑥⑦⑧⑨") },
  circledDark: { name: L("Siyah daire", "Negative circled"), map: fromStrings("🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩", "🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩", "⓿➊➋➌➍➎➏➐➑➒") },
  squared: { name: L("Kare içinde", "Squared"), map: fromStrings("🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉", "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉") },
  squaredDark: { name: L("Siyah kare", "Negative squared"), map: fromStrings("🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉", "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉") },
  fullwidth: { name: L("Geniş", "Full width"), map: math(0xff21, 0xff41, 0xff10) },
  smallCaps: { name: L("Küçük büyük harf", "Small caps"), map: fromStrings("", "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ") },
  superscript: { name: L("Üst simge", "Superscript"), map: fromStrings("ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ", "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ", "⁰¹²³⁴⁵⁶⁷⁸⁹") },
  parenthesized: { name: L("Parantezli", "Parenthesized"), map: fromStrings("🄐🄑🄒🄓🄔🄕🄖🄗🄘🄙🄚🄛🄜🄝🄞🄟🄠🄡🄢🄣🄤🄥🄦🄧🄨🄩", "⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵", "0⑴⑵⑶⑷⑸⑹⑺⑻⑼") },
  strike: { name: L("Üstü çizili", "Strikethrough"), fn: combining("\u0336") },
  underline: { name: L("Altı çizili", "Underline"), fn: combining("\u0332") },
  doubleUnderline: { name: L("Çift alt çizgi", "Double underline"), fn: combining("\u0333") },
  slash: { name: L("Eğik çizgili", "Slashed"), fn: combining("\u0338") },
  overline: { name: L("Üst çizgili", "Overline"), fn: combining("\u0305") },
  upsideDown: { name: L("Ters", "Upside down"), fn: (t) => upsideDown(t) },
  mirror: { name: L("Ayna", "Mirrored"), fn: (t) => [...t].reverse().map((c) => MIRROR[c] ?? c).join("") },
  wide: { name: L("Aralıklı", "Spaced out"), fn: (t) => [...t].join(" ") },
  bubbles: { name: L("Köpük", "Bubbles"), fn: (t) => [...t].map((c) => (/\s/.test(c) ? c : c + "\u20dd")).join("") },
};
const FLIP: Record<string, string> = { a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z", A: "∀", B: "ꓭ", C: "Ɔ", D: "ꓷ", E: "Ǝ", F: "Ⅎ", G: "⅁", H: "H", I: "I", J: "ſ", K: "ꓘ", L: "˥", M: "W", N: "N", O: "O", P: "Ԁ", Q: "Ό", R: "ꓤ", S: "S", T: "⊥", U: "∩", V: "Λ", W: "M", X: "X", Y: "⅄", Z: "Z", "1": "Ɩ", "2": "ᄅ", "3": "Ɛ", "4": "ㄣ", "5": "ϛ", "6": "9", "7": "ㄥ", "8": "8", "9": "6", "0": "0", ".": "˙", ",": "'", "'": ",", '"': "„", "?": "¿", "!": "¡", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", _: "‾", "&": "⅋", ";": "؛" };
const MIRROR: Record<string, string> = { "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", "/": "\\", "\\": "/", b: "d", d: "b", p: "q", q: "p", B: "ᙠ", C: "Ɔ", E: "Ǝ", J: "Ⴑ", L: "⅃", N: "И", R: "Я", S: "Ƨ", Z: "Ƹ", s: "ƨ", z: "ƹ", "?": "⸮" };
export function upsideDown(t: string): string {
  return lines(t).reverse().map((l) => [...l.normalize("NFD").replace(/[\u0300-\u036f]/g, "")].reverse().map((c) => FLIP[c] ?? c).join("")).join("\n");
}
export function fancy(text: string, style: string): string {
  const s = FANCY[style];
  if (!s) return text;
  if (s.fn) return s.fn(text);
  // Letters outside A–Z (ç, ş, ğ…) keep their accent on the styled base letter.
  return [...text.normalize("NFD")].map((c) => s.map![c] ?? c).join("").normalize("NFC");
}
let REVERSE: Map<string, string> | null = null;
/** Undo fancy styles: NFKC covers most math letters; the rest come from the tables above. */
export function plainText(text: string): string {
  if (!REVERSE) {
    REVERSE = new Map();
    for (const s of Object.values(FANCY)) if (s.map) for (const [k, v] of Object.entries(s.map)) if (!REVERSE.has(v)) REVERSE.set(v, k);
    for (const [k, v] of Object.entries(FLIP)) if (!REVERSE.has(v) && v !== k) REVERSE.set(v, k);
  }
  const stripped = text.replace(/[\u0332\u0333\u0336\u0338\u0305\u20dd]/g, "");
  return [...stripped].map((c) => REVERSE!.get(c) ?? c).join("").normalize("NFKC");
}
const fancyOp = (style: string): Op => ({ mono: false, sample: L("Merhaba dünya 2026", "Hello world 2026"), fn: (t) => fancy(t, style) });

/* ---------- analysis ---------- */

function topRepeats(items: string[], min: number, locale: string, max = 200): string {
  const counts = new Map<string, number>();
  for (const w of items) counts.set(w, (counts.get(w) ?? 0) + 1);
  return [...counts]
    .filter(([, n]) => n >= min)
    .sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], locale))
    .slice(0, max)
    .map(([w, n]) => `${n}×  ${w}`)
    .join("\n");
}
const STOP: Record<string, Set<string>> = {
  tr: new Set("ve veya ile de da bu şu o bir için gibi çok daha en ne mi mı mu mü ki ama ancak her hem ya olarak olan sonra önce kadar değil var yok ben sen biz siz onlar".split(" ")),
  en: new Set("the a an and or of to in on for with is are was were be been it this that as at by from but not you i we they he she his her their our your my".split(" ")),
};
const wordList = (t: string, locale: string) =>
  [...new Intl.Segmenter(locale, { granularity: "word" }).segment(t)].filter((s) => s.isWordLike).map((s) => s.segment.toLocaleLowerCase(locale));

export function doubledWords(t: string, locale: string): string[] {
  const out: string[] = [];
  for (const m of t.matchAll(/(?<![\p{L}\p{N}])([\p{L}\p{N}']+)\s+\1(?![\p{L}\p{N}])/giu)) out.push(m[0]);
  void locale;
  return out;
}

/* ---------- misc text helpers ---------- */

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", hellip: "…", mdash: "—", ndash: "–", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", copy: "©", reg: "®", trade: "™", euro: "€" };
export const decodeEntities = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) =>
    e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENTITIES[e.toLowerCase()] ?? m),
  );
export function stripTags(html: string, keepBreaks = true): string {
  let s = html.replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
  if (keepBreaks) s = s.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h[1-6]|tr|blockquote|pre|section|article)>/gi, "\n").replace(/<li[^>]*>/gi, "• ");
  s = decodeEntities(s.replace(/<[^>]+>/g, ""));
  return s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
export const straightQuotes = (s: string) => s.replace(/[‘’‚‛′]/g, "'").replace(/[“”„‟″«»]/g, '"');

const INVISIBLE = /[\u200b-\u200f\u2060\ufeff\u00ad]/g;

export function showWhitespace(t: string): string {
  return t
    .replace(/\u200b/g, "[ZWSP]").replace(/\u200c/g, "[ZWNJ]").replace(/\u200d/g, "[ZWJ]").replace(/\ufeff/g, "[BOM]").replace(/\u00ad/g, "[SHY]")
    .replace(/[\u200e\u200f]/g, (c) => (c === "\u200e" ? "[LRM]" : "[RLM]"))
    .replace(/\u00a0/g, "⍽").replace(/[\u2000-\u200a\u202f\u205f\u3000]/g, "◦")
    .replace(/ /g, "·").replace(/\t/g, "→\t").replace(/\r/g, "␍").replace(/\n/g, "↵\n");
}

export const LOREM = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(" ");

/* ---------- the operations ---------- */

export const OPS = {
  "text-cleaner": {
    params: [
      { key: "trim", kind: "toggle", label: L("Satır başı/sonu boşlukları sil", "Trim every line"), default: true },
      { key: "spaces", kind: "toggle", label: L("Çoklu boşlukları teke indir", "Collapse repeated spaces"), default: true },
      { key: "empty", kind: "toggle", label: L("Boş satırları sil", "Remove empty lines"), default: false },
      { key: "blank", kind: "toggle", label: L("Art arda boş satırları teke indir", "Collapse blank lines"), default: true },
      { key: "dedupe", kind: "toggle", label: L("Tekrarlanan satırları sil", "Remove duplicate lines"), default: false },
      { key: "quotes", kind: "toggle", label: L("Kıvrık tırnakları düzelt", "Straighten curly quotes"), default: false },
      { key: "invisible", kind: "toggle", label: L("Görünmez karakterleri sil", "Remove invisible characters"), default: true },
      { key: "tags", kind: "toggle", label: L("HTML etiketlerini sil", "Strip HTML tags"), default: false },
    ],
    sample: L("  Merhaba   dünya \u200b \n\n\n\n“Akıllı”   tırnaklar\nMerhaba   dünya", "  Hello   world \u200b \n\n\n\n“Smart”   quotes\nHello   world"),
    fn: (t, p) => {
      let s = t.replace(/\r\n?/g, "\n");
      if (b(p, "tags")) s = stripTags(s);
      if (b(p, "invisible")) s = s.replace(INVISIBLE, "");
      if (b(p, "quotes")) s = straightQuotes(s);
      if (b(p, "spaces")) s = s.replace(/[ \t\u00a0]{2,}/g, " ");
      let ls = lines(s);
      if (b(p, "trim")) ls = ls.map((l) => l.trim());
      if (b(p, "dedupe")) { const seen = new Set<string>(); ls = ls.filter((l) => !l.trim() || (!seen.has(l) && !!seen.add(l))); }
      if (b(p, "empty")) ls = ls.filter((l) => l.trim());
      s = ls.join("\n");
      if (b(p, "blank")) s = s.replace(/\n{3,}/g, "\n\n");
      return s.trim();
    },
  },
  "reverse-lines": { sample: L("birinci\nikinci\nüçüncü", "first\nsecond\nthird"), fn: (t) => lines(t).reverse().join("\n") },
  "remove-empty-lines": {
    params: [{ key: "spaces", kind: "toggle", label: L("Yalnızca boşluk içeren satırları da sil", "Also remove lines with only spaces"), default: true }],
    sample: L("elma\n\n   \narmut\n\n\nkiraz", "apple\n\n   \npear\n\n\ncherry"),
    fn: (t, p) => lines(t).filter((l) => (b(p, "spaces") ? l.trim() : l)).join("\n"),
  },
  "remove-duplicate-lines": {
    params: [
      { key: "ignoreCase", kind: "toggle", label: L("Büyük/küçük harfi yok say", "Ignore case"), default: false },
      { key: "trim", kind: "toggle", label: L("Baş/son boşlukları yok say", "Ignore surrounding spaces"), default: true },
      { key: "keepEmpty", kind: "toggle", label: L("Boş satırları koru", "Keep empty lines"), default: false },
    ],
    sample: L("elma\nArmut\nelma\narmut \nkiraz", "apple\nPear\napple\npear \ncherry"),
    fn: (t, p, locale) => {
      const seen = new Set<string>();
      return lines(t)
        .filter((l) => {
          if (!l.trim()) return b(p, "keepEmpty");
          let k = b(p, "trim") ? l.trim() : l;
          if (b(p, "ignoreCase")) k = k.toLocaleLowerCase(locale);
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        })
        .join("\n");
    },
  },
  "shuffle-lines": {
    sample: L("Ayşe\nMehmet\nZeynep\nCan\nElif", "Alice\nBob\nCarol\nDave\nEve"),
    fn: (t) => {
      const ls = lines(t);
      const r = new Uint32Array(ls.length);
      crypto.getRandomValues(r);
      for (let i = ls.length - 1; i > 0; i--) { const j = r[i] % (i + 1); [ls[i], ls[j]] = [ls[j], ls[i]]; }
      return ls.join("\n");
    },
  },
  "trim-whitespace": {
    params: [{ key: "side", kind: "choice", label: L("Nereden", "Where"), default: "both", options: [{ value: "both", label: L("İki yandan", "Both ends") }, { value: "start", label: L("Yalnızca baştan", "Start only") }, { value: "end", label: L("Yalnızca sondan", "End only") }] }],
    sample: L("   girintili satır   \n\tsekmeli satır\t\nson boşluklu   ", "   indented line   \n\ttabbed line\t\ntrailing spaces   "),
    fn: (t, p) => lines(t).map((l) => (p.side === "start" ? l.trimStart() : p.side === "end" ? l.trimEnd() : l.trim())).join("\n"),
  },
  "remove-extra-spaces": {
    params: [{ key: "tabs", kind: "toggle", label: L("Sekmeleri de boşluğa çevir", "Turn tabs into spaces too"), default: true }],
    sample: L("Bu   cümlede    fazladan     boşluk  var .", "This   sentence    has     extra  spaces ."),
    fn: (t, p) => lines(t).map((l) => (b(p, "tabs") ? l.replace(/[ \t\u00a0]+/g, " ") : l.replace(/ {2,}/g, " ")).replace(/ ([.,;:!?])/g, "$1").trim()).join("\n"),
  },
  "extract-urls": extractor(/\bhttps?:\/\/[^\s<>"'`)\]]+[^\s<>"'`)\].,;:!?]/gi, L("Siteye bak: https://ornek.com/sayfa?id=3, ya da http://test.org.", "See https://example.com/page?id=3, or http://test.org.")),
  "extract-emails": extractor(/[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}/gu, L("Bize destek@ornek.com ya da ali.veli@posta.net adresinden yazın.", "Write to support@example.com or jane.doe@mail.net.")),
  "extract-hashtags": extractor(/(?<![\p{L}\p{N}_])#[\p{L}\p{N}_]+/gu, L("Bugün #istanbul çok güzeldi #gezi #fotoğraf #istanbul", "Lovely day in #london #travel #photo #london")),
  "extract-mentions": extractor(/(?<![\p{L}\p{N}_@.])@[\p{L}\p{N}_.]+[\p{L}\p{N}_]/gu, L("@ayse ve @mehmet_k ile tanıştım, @ayse'ye selam!", "Met @alice and @bob_k today, hi @alice!")),
  "extract-numbers": {
    params: [...listParams.map((x) => ({ ...x, default: false })), { key: "decimals", kind: "toggle", label: L("Ondalıklı ve eksi sayıları tanı", "Include decimals and negatives"), default: true }],
    sample: L("3 elma 12,5 TL, sıcaklık -4 derece, 2026 yılı.", "3 apples cost $12.50, it was -4 degrees in 2026."),
    fn: (t, p, locale) => uniqueSorted((t.match(b(p, "decimals") ? /-?\d+(?:[.,]\d+)*/g : /\d+/g) ?? []), p, locale),
  },
  "extract-phone-numbers": extractor(/(?:\+\d{1,3}[\s.-]?)?(?:\(\d{1,4}\)[\s.-]?)?\d{2,4}(?:[\s.-]?\d{2,4}){2,4}/g, L("Ara: 0532 123 45 67 ya da +90 (212) 555-1234. Sipariş no: 12", "Call +1 (415) 555-0134 or 020 7946 0958. Order no: 12"), (s) => s.trim()),
  "camel-case": caseOp("camel"), "pascal-case": caseOp("pascal"), "snake-case": caseOp("snake"), "kebab-case": caseOp("kebab"),
  "constant-case": caseOp("constant"), "dot-case": caseOp("dot"), "path-case": caseOp("path"),
  lowercase: caseOp("lower"), uppercase: caseOp("upper"), "title-case": caseOp("title"), "sentence-case": caseOp("sentence"),
  "slug-generator": {
    params: [
      { key: "sep", kind: "choice", label: L("Ayırıcı", "Separator"), default: "-", options: [{ value: "-", label: "-" }, { value: "_", label: "_" }, { value: ".", label: "." }] },
      { key: "lower", kind: "toggle", label: L("Küçük harf", "Lowercase"), default: true },
    ],
    sample: L("Çağdaş Şehirde Güzel Öğün: 10 İpucu!", "Ten Tips for Café-Style Coffee at Home!"),
    fn: (t, p) => slugify(t, String(p.sep), b(p, "lower")),
  },
  "find-replace": {
    params: [
      { key: "find", kind: "text", label: L("Bul", "Find"), default: "2025", mono: true },
      { key: "replace", kind: "text", label: L("Yerine koy", "Replace with"), default: "2026", mono: true },
      { key: "regex", kind: "toggle", label: L("Düzenli ifade (regex)", "Regular expression"), default: false },
      { key: "caseSensitive", kind: "toggle", label: L("Büyük/küçük harfe duyarlı", "Match case"), default: false },
      { key: "word", kind: "toggle", label: L("Yalnızca tam kelime", "Whole words only"), default: false },
    ],
    sample: L("2025 raporu hazır. 2025 hedeflerinin çoğu tuttu; 12025 numaralı dosya ayrı.", "The 2025 report is ready. Most 2025 goals were met; file 12025 is separate."),
    fn: (t, p) => {
      const find = String(p.find);
      if (!find) return t;
      let src = b(p, "regex") ? find : find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (b(p, "word")) src = `(?<![\\p{L}\\p{N}_])(?:${src})(?![\\p{L}\\p{N}_])`;
      const re = new RegExp(src, `gu${b(p, "caseSensitive") ? "" : "i"}`);
      const rep = String(p.replace).replace(/\\n/g, "\n").replace(/\\t/g, "\t");
      return b(p, "regex") ? t.replace(re, rep) : t.replace(re, () => rep);
    },
  },
  "line-numbers": {
    params: [
      { key: "mode", kind: "choice", label: L("İşlem", "Action"), default: "add", options: [{ value: "add", label: L("Numara ekle", "Add numbers") }, { value: "remove", label: L("Numaraları sil", "Remove numbers") }] },
      { key: "start", kind: "number", label: L("Başlangıç", "Start at"), default: 1, min: 0 },
      { key: "sep", kind: "choice", label: L("Ayırıcı", "Separator"), default: ". ", options: [{ value: ". ", label: "1. " }, { value: ") ", label: "1) " }, { value: ": ", label: "1: " }, { value: "\t", label: L("Sekme", "Tab") }, { value: " | ", label: "1 | " }] },
      { key: "pad", kind: "toggle", label: L("Sıfırla hizala (01, 02…)", "Pad with zeros (01, 02…)"), default: false },
      { key: "skipEmpty", kind: "toggle", label: L("Boş satırları numaralama", "Skip empty lines"), default: false },
    ],
    sample: L("Un\nŞeker\n\nYumurta\nSüt", "Flour\nSugar\n\nEggs\nMilk"),
    fn: (t, p) => {
      const ls = lines(t);
      if (p.mode === "remove") return ls.map((l) => l.replace(/^\s*\d+\s*(?:[.):|-]\s?|\t)\s*/, "")).join("\n");
      let n = Number(p.start) || 0;
      const width = String(n + ls.length).length;
      return ls
        .map((l) => {
          if (b(p, "skipEmpty") && !l.trim()) return l;
          const num = b(p, "pad") ? String(n).padStart(width, "0") : String(n);
          n++;
          return num + p.sep + l;
        })
        .join("\n");
    },
  },
  "whitespace-visualizer": {
    sample: L("İki  boşluk,\tsekme,\u00a0bölünmez\u200bgörünmez \nson boşluk ", "Two  spaces,\ttab,\u00a0no-break\u200bzero-width \ntrailing space "),
    fn: (t) => showWhitespace(t),
  },
  "strip-html-tags": {
    params: [{ key: "breaks", kind: "toggle", label: L("Paragraf ve satır sonlarını koru", "Keep paragraph and line breaks"), default: true }],
    sample: L("<h1>Başlık</h1><p>Bir <b>kalın</b> &amp; <a href=\"#\">bağlantılı</a> paragraf.</p><ul><li>Bir</li><li>İki</li></ul>", "<h1>Title</h1><p>A <b>bold</b> &amp; <a href=\"#\">linked</a> paragraph.</p><ul><li>One</li><li>Two</li></ul>"),
    fn: (t, p) => stripTags(t, b(p, "breaks")),
  },
  "smart-quotes": { mono: false, sample: L("“Merhaba” dedi, ‘nasılsın?’ — «iyiyim»", "“Hello,” she said, ‘it’s fine.’"), fn: (t) => straightQuotes(t) },
  "duplicate-word-finder": {
    params: [
      { key: "min", kind: "number", label: L("En az tekrar", "Minimum repeats"), default: 3, min: 2 },
      { key: "stop", kind: "toggle", label: L("Sık kullanılan bağlaçları atla", "Skip common filler words"), default: true },
    ],
    sample: L("Bu çok çok güzel bir gün. Gerçekten çok güzel, güzel olduğu kadar da sıcak bir gün.", "This is a really really nice day. A really nice, nice and warm day."),
    fn: (t, p, locale) => {
      const stop = STOP[locale] ?? STOP.en;
      const doubles = doubledWords(t, locale);
      const list = topRepeats(wordList(t, locale).filter((w) => !b(p, "stop") || !stop.has(w)), Number(p.min) || 2, locale);
      const head = locale === "tr" ? ["Art arda yazılmış kelimeler:", "Sık kullanılan kelimeler:", "(yok)"] : ["Accidental doubles:", "Most repeated words:", "(none)"];
      return `${head[0]}\n${doubles.length ? doubles.map((d) => `• ${d}`).join("\n") : head[2]}\n\n${head[1]}\n${list || head[2]}`;
    },
  },
  "repeated-phrase-finder": {
    params: [
      { key: "n", kind: "number", label: L("Kelime sayısı", "Phrase length (words)"), default: 3, min: 2, max: 8 },
      { key: "min", kind: "number", label: L("En az tekrar", "Minimum repeats"), default: 2, min: 2 },
    ],
    sample: L("Her şey yolunda gidiyor. Bence her şey yolunda gidiyor ve her şey yolunda olacak.", "At the end of the day, it works. At the end of the day we ship, at the end of it all."),
    fn: (t, p, locale) => {
      const ws = wordList(t, locale);
      const n = Math.max(2, Number(p.n) || 3);
      const grams: string[] = [];
      for (let i = 0; i + n <= ws.length; i++) grams.push(ws.slice(i, i + n).join(" "));
      return topRepeats(grams, Number(p.min) || 2, locale) || (locale === "tr" ? "Tekrar eden ifade bulunamadı." : "No repeated phrases found.");
    },
  },
  "fancy-to-plain-text": { mono: false, sample: L("𝐌𝐞𝐫𝐡𝐚𝐛𝐚 𝓭ü𝓷𝔂𝓪 ⓣⓔⓢⓣ ᴋüçüᴋ", "𝐇𝐞𝐥𝐥𝐨 𝓦𝓸𝓻𝓵𝓭 ⓣⓔⓢⓣ sᴍᴀʟʟ"), fn: (t) => plainText(t) },
  "bold-text-generator": fancyOp("bold"),
  "italic-text-generator": fancyOp("italic"),
  "cursive-text-generator": fancyOp("script"),
  "strikethrough-text": fancyOp("strike"),
  "upside-down-text": fancyOp("upsideDown"),
  "small-caps-text": fancyOp("smallCaps"),
  "bubble-text": {
    params: [{ key: "style", kind: "choice", label: L("Biçim", "Style"), default: "circled", options: ["circled", "circledDark", "squared", "squaredDark"].map((v) => ({ value: v, label: FANCY[v].name })) }],
    mono: false,
    sample: L("Merhaba 2026", "Hello 2026"),
    fn: (t, p) => fancy(t, String(p.style)),
  },
  "word-frequency": {
    params: [{ key: "top", kind: "number", label: L("Gösterilecek kelime", "Words to show"), default: 30, min: 1, max: 1000 }, { key: "min", kind: "number", label: L("En kısa kelime uzunluğu", "Shortest word length"), default: 3, min: 1, max: 20 }],
    sample: L("Elma, armut ve elma. Armut da elma kadar tatlı; elma ise en sevilen meyve.", "Apple, pear and apple. Pear is as sweet as apple; apple is the favourite fruit."),
    fn: (t, p, locale) => {
      const counts = new Map<string, number>();
      for (const w of t.toLocaleLowerCase(locale).split(/[^\p{L}\p{N}'’-]+/u)) if (w && [...w].length >= Number(p.min)) counts.set(w, (counts.get(w) ?? 0) + 1);
      const total = [...counts.values()].reduce((a, b) => a + b, 0);
      return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], locale)).slice(0, Number(p.top)).map(([w, n]) => `${w}\t${n}\t${((n / total) * 100).toFixed(1)}%`).join("\n");
    },
  },
  "wrap-text": {
    params: [{ key: "width", kind: "number", label: L("Satır genişliği (karakter)", "Line width (characters)"), default: 40, min: 5, max: 500 }, { key: "hard", kind: "toggle", label: L("Uzun kelimeleri de böl", "Break long words too"), default: false }],
    sample: L("Bu uzun cümle belirli bir karakter sayısında yeni satıra geçecek şekilde kelimeler bölünmeden sarılır.", "This long sentence is wrapped at a set number of characters without breaking words in the middle."),
    fn: (t, p) => {
      const w = Number(p.width);
      return lines(t).map((line) => {
        const out: string[] = []; let cur = "";
        for (let word of line.split(/\s+/).filter(Boolean)) {
          while (b(p, "hard") && [...word].length > w) { if (cur) { out.push(cur); cur = ""; } out.push([...word].slice(0, w).join("")); word = [...word].slice(w).join(""); }
          if (!cur) cur = word; else if ([...cur].length + 1 + [...word].length <= w) cur += " " + word; else { out.push(cur); cur = word; }
        }
        out.push(cur);
        return out.join("\n");
      }).join("\n");
    },
  },
  "add-prefix-suffix": {
    params: [{ key: "pre", kind: "text", label: L("Başa ekle", "Prefix"), default: "- ", mono: true }, { key: "suf", kind: "text", label: L("Sona ekle", "Suffix"), default: "", mono: true }, { key: "skip", kind: "toggle", label: L("Boş satırları atla", "Skip empty lines"), default: true }],
    sample: L("elma\narmut\n\nkiraz", "apple\npear\n\ncherry"),
    fn: (t, p) => lines(t).map((l, i) => (b(p, "skip") && !l.trim() ? l : `${String(p.pre).replaceAll("{n}", String(i + 1))}${l}${String(p.suf).replaceAll("{n}", String(i + 1))}`)).join("\n"),
  },
  "nato-alphabet": {
    params: [{ key: "alpha", kind: "choice", label: L("Alfabe", "Alphabet"), default: "nato", options: [{ value: "nato", label: L("NATO (uluslararası)", "NATO (international)") }, { value: "tr", label: L("Türkçe (Adana, Bolu…)", "Turkish (Adana, Bolu…)") }] }],
    sample: L("Stayin 2026", "Stayin 2026"),
    fn: (t, p) => {
      const NATO = "Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu".split(" ");
      const DIG = "Zero One Two Three Four Five Six Seven Eight Nine".split(" ");
      const TR: Record<string, string> = { a: "Adana", b: "Bolu", c: "Ceyhan", ç: "Çanakkale", d: "Denizli", e: "Edirne", f: "Fatsa", g: "Giresun", ğ: "Yumuşak G", h: "Hatay", ı: "Isparta", i: "İzmir", j: "Jandarma", k: "Kars", l: "Lüleburgaz", m: "Muş", n: "Niğde", o: "Ordu", ö: "Ödemiş", p: "Pazar", q: "Kuyu", r: "Rize", s: "Sinop", ş: "Şırnak", t: "Tokat", u: "Uşak", ü: "Ünye", v: "Van", w: "Duble V", x: "Iks", y: "Yozgat", z: "Zonguldak" };
      const DTR = "Sıfır Bir İki Üç Dört Beş Altı Yedi Sekiz Dokuz".split(" ");
      const tr = p.alpha === "tr";
      return lines(t).map((line) => [...line].map((ch) => {
        if (/\s/.test(ch)) return "/";
        if (/\d/.test(ch)) return (tr ? DTR : DIG)[+ch];
        const lo = ch.toLocaleLowerCase(tr ? "tr" : "en");
        if (tr) return TR[lo] ?? ch;
        const k = lo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace("ı", "i");
        return /^[a-z]$/.test(k) ? NATO[k.charCodeAt(0) - 97] : ch;
      }).join(" ")).join("\n");
    },
  },
  "reverse-text": {
    params: [{ key: "mode", kind: "choice", label: L("Ne ters çevrilsin", "Reverse"), default: "chars", options: [{ value: "chars", label: L("Harfler", "Characters") }, { value: "words", label: L("Kelime sırası", "Word order") }, { value: "each", label: L("Her kelimenin harfleri", "Letters in each word") }] }],
    sample: L("Merhaba dünya, bugün güzel bir gün", "Hello world, what a lovely day"),
    fn: (t, p) => {
      const seg = (x: string) => Array.from(new Intl.Segmenter().segment(x), (g) => g.segment);
      return lines(t).map((l) => p.mode === "words" ? l.split(/(\s+)/).reverse().join("") : p.mode === "each" ? l.split(/(\s+)/).map((w) => seg(w).reverse().join("")).join("") : seg(l).reverse().join("")).join("\n");
    },
  },
  "turkish-to-ascii": {
    sample: L("Çağrı Şükrü Öğüt, İğdır'da ılık bir günde", "Çağrı Şükrü Öğüt, İğdır'da ılık bir günde"),
    fn: (t) => t.replace(/[çğıöşüÇĞİÖŞÜâîûÂÎÛ]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", Ç: "C", Ğ: "G", İ: "I", Ö: "O", Ş: "S", Ü: "U", â: "a", î: "i", û: "u", Â: "A", Î: "I", Û: "U" })[c] ?? c),
  },
  "join-lines": {
    params: [{ key: "sep", kind: "text", label: L("Ayırıcı", "Separator"), default: ", ", mono: true }, { key: "wrap", kind: "text", label: L("Her ögeyi şununla sar", "Wrap each item in"), default: "", mono: true }, { key: "skip", kind: "toggle", label: L("Boş satırları atla", "Skip empty lines"), default: true }],
    sample: L("elma\narmut\n\nkiraz", "apple\npear\n\ncherry"),
    fn: (t, p) => lines(t).map((l) => l.trim()).filter((l) => !b(p, "skip") || l).map((l) => `${p.wrap}${l}${p.wrap}`).join(String(p.sep).replace(/\\n/g, "\n").replace(/\\t/g, "\t")),
  },
  "split-to-lines": {
    params: [{ key: "sep", kind: "text", label: L("Ayırıcı (boşsa virgül, noktalı virgül ve sekme)", "Separator (empty: comma, semicolon and tab)"), default: "", mono: true }, { key: "trim", kind: "toggle", label: L("Boşlukları ve tırnakları temizle", "Trim spaces and quotes"), default: true }],
    sample: L("elma, armut; kiraz,\"muz\"", "apple, pear; cherry,\"banana\""),
    fn: (t, p) => {
      const parts = String(p.sep) ? t.split(String(p.sep)) : t.split(/[,;\t\n]/);
      return parts.map((x) => (b(p, "trim") ? x.trim().replace(/^(["'])(.*)\1$/, "$2") : x)).filter((x) => x !== "").join("\n");
    },
  },
  "acronym-generator": {
    params: [{ key: "dots", kind: "toggle", label: L("Harflerin arasına nokta koy", "Dots between letters"), default: false }, { key: "small", kind: "toggle", label: L("Kısa bağlaçları atla (ve, ile, of, the…)", "Skip short joining words (and, of, the…)"), default: true }],
    sample: L("Türkiye Büyük Millet Meclisi\nyapay zekâ ve makine öğrenmesi", "as soon as possible\nfrequently asked questions"),
    fn: (t, p, locale) => {
      const SKIP = new Set(["ve", "ile", "veya", "ya", "da", "de", "and", "of", "the", "a", "an", "for", "to", "in", "on", "or"]);
      return lines(t).map((l) => {
        const ws = l.split(/[\s-]+/).filter((w) => w && (!b(p, "small") || !SKIP.has(w.toLocaleLowerCase(locale))));
        return ws.map((w) => [...w][0].toLocaleUpperCase(locale)).join(b(p, "dots") ? "." : "") + (b(p, "dots") && ws.length ? "." : "");
      }).join("\n");
    },
  },
  "remove-punctuation": {
    params: [{ key: "keepApos", kind: "toggle", label: L("Kesme işaretini koru (Ali'nin)", "Keep apostrophes (don't)"), default: true }, { key: "digits", kind: "toggle", label: L("Rakamları da sil", "Remove digits too"), default: false }],
    sample: L("Merhaba, dünya! Ali'nin 3 kedisi var; değil mi?", "Hello, world! Don't you have 3 cats; right?"),
    fn: (t, p) => t.replace(b(p, "keepApos") ? /(?![''])[\p{P}\p{S}]/gu : /[\p{P}\p{S}]/gu, "").replace(b(p, "digits") ? /\p{N}/gu : /(?!)/g, "").replace(/[ \t]{2,}/g, " "),
  },
  "remove-line-breaks": {
    params: [{ key: "keepPara", kind: "toggle", label: L("Paragrafları koru (boş satırlar)", "Keep paragraphs (blank lines)"), default: true }, { key: "hyphen", kind: "toggle", label: L("Satır sonu tirelerini birleştir (kelime-\\nler)", "Rejoin hyphenated breaks (hyph-\\nen)"), default: true }],
    sample: L("PDF'ten kopyalanan bu metin satır\nsatır bölünmüş ve oku-\nması zor.\n\nYeni paragraf burada\nbaşlıyor.", "Text copied from a PDF is broken\ninto short lines and hard to re-\nad.\n\nA new paragraph starts\nhere."),
    fn: (t, p) => {
      let x = t.replace(/\r\n?/g, "\n");
      if (b(p, "hyphen")) x = x.replace(/(\p{L})-\n(\p{Ll})/gu, "$1$2");
      const join = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean).join(" ");
      return b(p, "keepPara") ? x.split(/\n\s*\n/).map(join).filter(Boolean).join("\n\n") : join(x);
    },
  },
  "alternating-case": {
    params: [{ key: "mode", kind: "choice", label: L("Düzen", "Pattern"), default: "alt", options: [{ value: "alt", label: L("aLtErNe", "aLtErNaTe") }, { value: "random", label: L("Rastgele", "Random") }, { value: "invert", label: L("Büyük ↔ küçük", "Invert case") }] }],
    sample: L("bunu ciddiye almıyorum", "i am not taking this seriously"),
    fn: (t, p, locale) => {
      let i = 0;
      return [...t].map((c) => {
        const up = c.toLocaleUpperCase(locale), lo = c.toLocaleLowerCase(locale);
        if (up === lo) return c;
        if (p.mode === "invert") return c === up ? lo : up;
        const u = p.mode === "random" ? Math.random() < 0.5 : i++ % 2 === 1;
        return u ? up : lo;
      }).join("");
    },
  },
  "text-repeater": {
    params: [{ key: "times", kind: "number", label: L("Tekrar sayısı", "Repeat count"), default: 5, min: 1, max: 10000 }, { key: "sep", kind: "choice", label: L("Ayırıcı", "Separator"), default: "line", options: [{ value: "line", label: L("Yeni satır", "New line") }, { value: "space", label: L("Boşluk", "Space") }, { value: "none", label: L("Hiçbiri", "None") }, { value: "comma", label: L("Virgül", "Comma") }] }, { key: "num", kind: "toggle", label: L("Numara ekle", "Add numbers"), default: false }],
    sample: L("Merhaba", "Hello"),
    fn: (t, p) => {
      const sep = ({ line: "\n", space: " ", none: "", comma: ", " } as Record<string, string>)[String(p.sep)] ?? "\n";
      return Array.from({ length: Math.min(10000, Number(p.times)) }, (_, i) => (b(p, "num") ? `${i + 1}. ${t}` : t)).join(sep);
    },
  },
  "remove-accents": {
    params: [{ key: "keepTr", kind: "toggle", label: L("Türkçe harflere dokunma (ç ğ ı ö ş ü)", "Leave Turkish letters (ç ğ ı ö ş ü)"), default: false }],
    sample: L("Crème brûlée, São Paulo, Ångström, Łódź ve Çağrı", "Crème brûlée, São Paulo, Ångström, Łódź and Çağrı"),
    fn: (t, p) => {
      const EXTRA: Record<string, string> = { ł: "l", Ł: "L", ø: "o", Ø: "O", đ: "d", Đ: "D", ß: "ss", æ: "ae", Æ: "AE", œ: "oe", Œ: "OE", ı: "i" };
      const keep = b(p, "keepTr") ? /[çğıöşüÇĞİÖŞÜ]/ : /(?!)/;
      return [...t].map((c) => (keep.test(c) ? c : EXTRA[c] ?? c.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))).join("");
    },
  },
  "sort-words": {
    params: [{ key: "order", kind: "choice", label: L("Sıra", "Order"), default: "az", options: [{ value: "az", label: L("A → Z", "A → Z") }, { value: "za", label: L("Z → A", "Z → A") }, { value: "len", label: L("Uzunluğa göre", "By length") }] }, { key: "unique", kind: "toggle", label: L("Tekrarları kaldır", "Remove duplicates"), default: false }],
    sample: L("zeytin elma çilek armut ılgaz ısparta", "zebra apple cherry banana apple"),
    fn: (t, p, locale) => lines(t).map((l) => {
      let ws = l.split(/\s+/).filter(Boolean);
      if (b(p, "unique")) ws = [...new Set(ws)];
      const cmp = new Intl.Collator(locale).compare;
      ws.sort(p.order === "len" ? (a, c) => [...a].length - [...c].length || cmp(a, c) : cmp);
      if (p.order === "za") ws.reverse();
      return ws.join(" ");
    }).join("\n"),
  },
  "sentence-per-line": {
    sample: L("İlk cümle burada. İkinci cümle mi? Evet! Dr. Ali 3.5 saat bekledi.", "First sentence here. Second one? Yes! Dr. Smith waited 3.5 hours."),
    fn: (t, _p, locale) => Array.from(new Intl.Segmenter(locale, { granularity: "sentence" }).segment(t.replace(/\s*\n\s*/g, " ")), (s) => s.segment.trim()).filter(Boolean).join("\n"),
  },
  "letter-frequency": {
    params: [{ key: "case", kind: "toggle", label: L("Büyük/küçük harfi ayır", "Case sensitive"), default: false }, { key: "all", kind: "toggle", label: L("Rakam ve işaretleri de say", "Count digits and symbols too"), default: false }],
    sample: L("Merhaba dünya, bugün hava çok güzel.", "Hello world, the weather is lovely today."),
    fn: (t, p, locale) => {
      const counts = new Map<string, number>();
      for (const ch of b(p, "case") ? t : t.toLocaleLowerCase(locale)) if (b(p, "all") ? !/\s/.test(ch) : /\p{L}/u.test(ch)) counts.set(ch, (counts.get(ch) ?? 0) + 1);
      const total = [...counts.values()].reduce((a, c) => a + c, 0);
      return [...counts].sort((a, c) => c[1] - a[1] || a[0].localeCompare(c[0], locale)).map(([ch, n]) => `${ch}\t${n}\t${((n / total) * 100).toFixed(1)}%`).join("\n");
    },
  },
  "indent-text": {
    params: [{ key: "dir", kind: "choice", label: L("İşlem", "Action"), default: "add", options: [{ value: "add", label: L("Girinti ekle", "Indent") }, { value: "remove", label: L("Girinti kaldır", "Outdent") }, { value: "dedent", label: L("Ortak girintiyi kaldır", "Remove common indent") }] }, { key: "size", kind: "number", label: L("Boşluk sayısı", "Spaces"), default: 2, min: 1, max: 16 }, { key: "tab", kind: "toggle", label: L("Boşluk yerine sekme", "Use a tab instead"), default: false }],
    sample: L("    function selam() {\n      return 1;\n    }", "    function hello() {\n      return 1;\n    }"),
    fn: (t, p) => {
      const ls = lines(t), unit = b(p, "tab") ? "\t" : " ".repeat(Number(p.size));
      if (p.dir === "add") return ls.map((l) => (l.trim() ? unit + l : l)).join("\n");
      if (p.dir === "remove") return ls.map((l) => (l.startsWith(unit) ? l.slice(unit.length) : l.replace(/^[ \t]+/, (w) => w.slice(Math.min(w.length, unit.length))))).join("\n");
      const min = Math.min(...ls.filter((l) => l.trim()).map((l) => /^[ \t]*/.exec(l)![0].length));
      return ls.map((l) => l.slice(Number.isFinite(min) ? Math.min(min, /^[ \t]*/.exec(l)![0].length) : 0)).join("\n");
    },
  },
  "strip-list-markers": {
    sample: L("1. Elma\n2) Armut\n- Kiraz\n• Muz\n* Çilek\na) İncir\n[ ] Görev\n[x] Biten görev", "1. Apple\n2) Pear\n- Cherry\n• Banana\n* Strawberry\na) Fig\n[ ] Task\n[x] Done task"),
    fn: (t) => lines(t).map((l) => l.replace(/^(\s*)(?:[-*+•·▪◦‣–—]\s+|\d+[.)]\s+|[a-zA-Z][.)]\s+|\[[ xX]\]\s+)+/, "$1")).join("\n"),
  },
  "youtube-chapters": {
    params: [{ key: "fix", kind: "toggle", label: L("Sorunları düzelt (00:00 ekle, sırala, biçimle)", "Fix problems (add 00:00, sort, format)"), default: true }],
    sample: L("Giriş\n1:20 Kurulum\n5:02 İlk ayarlar\n5:08 Hızlı ipucu\n12:45 Sonuç", "Intro\n1:20 Setup\n5:02 First settings\n5:08 Quick tip\n12:45 Wrap-up"),
    fn: (t, p, l) => {
      const tr = l === "tr";
      const toS = (x: string) => x.split(":").map(Number).reduce((a, c) => a * 60 + c, 0);
      const fmtT = (s: number, long: boolean) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60; return (long ? `${h}:${String(m).padStart(2, "0")}` : `${String(m).padStart(2, "0")}`) + `:${String(sec).padStart(2, "0")}`; };
      const items: { s: number; title: string }[] = [];
      const loose: string[] = [];
      for (const raw of t.split(/\r?\n/)) {
        const line = raw.trim();
        if (!line) continue;
        const tm = /((?:\d{1,2}:)?\d{1,2}:\d{2})/.exec(line);
        if (!tm) { loose.push(line); continue; }
        items.push({ s: toS(tm[1]), title: line.replace(tm[0], "").replace(/^[\s\-–—:|•*()]+|[\s\-–—:|()]+$/g, "") });
      }
      const issues: string[] = [];
      if (b(p, "fix")) {
        items.sort((a, c) => a.s - c.s);
        if (!items.length || items[0].s !== 0) items.unshift({ s: 0, title: loose[0] ?? (tr ? "Giriş" : "Intro") });
      }
      if (!items.length || items[0].s !== 0) issues.push(tr ? "İlk bölüm 00:00'da başlamalı." : "The first chapter must start at 00:00.");
      if (items.length < 3) issues.push(tr ? "En az 3 bölüm gerekir." : "You need at least 3 chapters.");
      items.forEach((it, i) => {
        const next = items[i + 1];
        if (next && next.s <= it.s) issues.push(tr ? `"${next.title}" önceki bölümden sonra gelmeli.` : `"${next.title}" must come after the previous chapter.`);
        else if (next && next.s - it.s < 10) issues.push(tr ? `"${it.title}" 10 saniyeden kısa (${next.s - it.s} sn).` : `"${it.title}" is shorter than 10 seconds (${next.s - it.s}s).`);
        if (!it.title) issues.push(tr ? `${fmtT(it.s, false)} bölümünün başlığı yok.` : `Chapter at ${fmtT(it.s, false)} has no title.`);
      });
      const long = items.some((x) => x.s >= 3600);
      const list = items.map((x) => `${fmtT(x.s, long)} ${x.title}`).join("\n");
      return issues.length ? `${list}\n\n${tr ? "⚠ YouTube bu bölümleri göstermeyebilir:" : "⚠ YouTube may not show these chapters:"}\n${issues.map((x) => `- ${x}`).join("\n")}` : `${list}\n\n✓ ${tr ? "YouTube kurallarına uygun" : "Meets YouTube's rules"}`;
    },
  },
  "remove-emoji": {
    params: [{ key: "symbols", kind: "toggle", label: L("Diğer simgeleri de sil (★ ♥ ✓)", "Also remove other symbols (★ ♥ ✓)"), default: false }],
    sample: L("Harika bir gün 🌞🎉 Kahve ☕ ve kitap 📚 ★ ✓", "What a day 🌞🎉 Coffee ☕ and books 📚 ★ ✓"),
    fn: (t, p) => t.replace(b(p, "symbols") ? /(\p{Extended_Pictographic}|\p{So})(\uFE0F|\u200D|\p{Emoji_Modifier}|\p{Extended_Pictographic})*/gu : /\p{Extended_Pictographic}(\uFE0F|\u200D|\p{Emoji_Modifier}|\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}])*|[\u{1F1E6}-\u{1F1FF}]{2}/gu, "").replace(/[ \t]{2,}/g, " ").replace(/ +$/gm, ""),
  },
  "extract-emoji": {
    params: [{ key: "count", kind: "toggle", label: L("Sayıları göster", "Show counts"), default: true }],
    sample: L("Harika 🎉🎉 bir gün 🌞 kahve ☕ 🎉 👍🏽", "Great 🎉🎉 day 🌞 coffee ☕ 🎉 👍🏽"),
    fn: (t, p) => {
      const seg = Array.from(new Intl.Segmenter().segment(t), (g) => g.segment).filter((g) => /\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}]/u.test(g));
      const counts = new Map<string, number>();
      for (const e of seg) counts.set(e, (counts.get(e) ?? 0) + 1);
      const rows = [...counts].sort((a, c) => c[1] - a[1]);
      return b(p, "count") ? rows.map(([e, n]) => `${e}\t${n}`).join("\n") : rows.map(([e]) => e).join(" ");
    },
  },
  "lines-to-array": {
    params: [{ key: "lang", kind: "choice", label: L("Biçim", "Format"), default: "json", options: [{ value: "json", label: "JSON" }, { value: "js", label: "JavaScript" }, { value: "python", label: "Python" }, { value: "php", label: "PHP" }, { value: "sql", label: "SQL IN (...)" }] }, { key: "numbers", kind: "toggle", label: L("Sayıları tırnaksız yaz", "Leave numbers unquoted"), default: true }, { key: "multi", kind: "toggle", label: L("Her öge ayrı satırda", "One item per line"), default: false }],
    sample: L("elma\narmut\n42\nkiraz", "apple\npear\n42\ncherry"),
    fn: (t, p) => {
      const items = t.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
      const lang = String(p.lang);
      const q = (s: string) => {
        if (b(p, "numbers") && /^-?\d+(\.\d+)?$/.test(s)) return s;
        if (lang === "sql") return `'${s.replace(/'/g, "''")}'`;
        if (lang === "python" || lang === "php") return `'${s.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
        return JSON.stringify(s);
      };
      const sep = b(p, "multi") ? ",\n  " : ", ";
      const body = items.map(q).join(sep), wrap = (o: string, c: string) => (b(p, "multi") ? `${o}\n  ${body}\n${c}` : `${o}${body}${c}`);
      if (lang === "sql") return wrap("IN (", ")");
      if (lang === "js") return `const items = ${wrap("[", "]")};`;
      if (lang === "python") return `items = ${wrap("[", "]")}`;
      if (lang === "php") return `$items = ${wrap("[", "]")};`;
      return wrap("[", "]");
    },
  },
} satisfies Record<string, Op>;

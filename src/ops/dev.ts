import { decodeBase64 } from "@/tools/developer/base64/codec";
import { urlCode } from "@/tools/developer/url-encoder/run";
import { decodeEntities } from "./text";
import type { Op, Values } from "./types";

const L = (tr: string, en: string) => ({ tr, en });
const b = (p: Values, k: string) => p[k] === true;

const ALPHA = { en: "abcdefghijklmnopqrstuvwxyz", tr: "abcçdefgğhıijklmnoöprsştuüvyz" } as const;

/** Shift each letter by `shifts[i % n]` within the chosen alphabet, keeping case; other characters pass through. */
export function shiftLetters(text: string, shifts: number[], alpha: keyof typeof ALPHA, dir: 1 | -1): string {
  const a = [...ALPHA[alpha]], L = alpha === "tr" ? "tr" : "en", n = a.length;
  let k = 0;
  return [...text].map((ch) => {
    const lo = ch.toLocaleLowerCase(L), i = a.indexOf(lo);
    if (i < 0) return ch;
    const s = shifts.length ? shifts[k++ % shifts.length] : 0;
    const out = a[(((i + dir * s) % n) + n) % n];
    return ch === lo ? out : out.toLocaleUpperCase(L);
  }).join("");
}

export function atbash(text: string, alpha: keyof typeof ALPHA): string {
  const a = [...ALPHA[alpha]], L = alpha === "tr" ? "tr" : "en";
  return [...text].map((ch) => {
    const lo = ch.toLocaleLowerCase(L), i = a.indexOf(lo);
    if (i < 0) return ch;
    const out = a[a.length - 1 - i];
    return ch === lo ? out : out.toLocaleUpperCase(L);
  }).join("");
}

const ALPHA_PARAM = { key: "alpha", kind: "choice" as const, label: L("Alfabe", "Alphabet"), default: "en", options: [{ value: "en", label: L("İngilizce (26 harf)", "English (26 letters)") }, { value: "tr", label: L("Türkçe (29 harf)", "Turkish (29 letters)") }] };

/** Read "1.234.567,89", "1,234,567.89", "1 234,5" or "-0.5": the last of . or , followed by 1–2 or 4+ digits is the decimal mark. */
export function parseLooseNumber(s: string): number | null {
  let x = s.replace(/[\s'’_]/g, "");
  if (!/^[-+]?[\d.,]+$/.test(x)) return null;
  const lastDot = x.lastIndexOf("."), lastComma = x.lastIndexOf(",");
  const dec = Math.max(lastDot, lastComma);
  if (dec >= 0) {
    const mark = x[dec], after = x.length - dec - 1;
    const other = mark === "." ? "," : ".";
    const multiple = x.split(mark).length > 2;
    const lead = x.replace(/^[-+]/, "").split(mark)[0].length;
    const isThousands = !x.includes(other) && (multiple || (after === 3 && lead <= 3));
    x = isThousands ? x.split(mark).join("") : x.split(other).join("").replace(mark, ".");
  }
  const n = Number(x);
  return Number.isFinite(n) ? n : null;
}

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Small CommonMark-ish converter: headings, emphasis, code, links, images, lists, quotes, rules, tables. Raw HTML is escaped. */
export function markdownToHtml(md: string): string {
  const inline = (s: string) => {
    const codes: string[] = [];
    let x = s.replace(/`([^`]+)`/g, (_, c: string) => `\u0000${codes.push(`<code>${escHtml(c)}</code>`) - 1}\u0000`);
    x = escHtml(x)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, a, u, ti) => `<img src="${safeUrl(u)}" alt="${a}"${ti ? ` title="${ti}"` : ""}>`)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, a, u) => `<a href="${safeUrl(u)}">${a}</a>`)
      .replace(/(\*\*|__)(?=\S)(.+?)(?<=\S)\1/g, "<strong>$2</strong>")
      .replace(/(\*|_)(?=\S)(.+?)(?<=\S)\1/g, "<em>$2</em>")
      .replace(/~~(.+?)~~/g, "<del>$1</del>")
      .replace(/ {2,}$/gm, "<br>");
    return x.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]);
  };
  const lines = md.replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    const fence = /^(```|~~~)\s*([\w+-]*)/.exec(l);
    if (fence) {
      const body: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith(fence[1]); i++) body.push(lines[i]);
      i++;
      out.push(`<pre><code${fence[2] ? ` class="language-${fence[2]}"` : ""}>${escHtml(body.join("\n"))}</code></pre>`);
      continue;
    }
    const h = /^(#{1,6})\s+(.*?)\s*#*$/.exec(l);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^ {0,3}([-*_])( *\1){2,} *$/.test(l)) { out.push("<hr>"); i++; continue; }
    if (/^>\s?/.test(l)) {
      const body: string[] = [];
      for (; i < lines.length && /^>\s?/.test(lines[i]); i++) body.push(lines[i].replace(/^>\s?/, ""));
      out.push(`<blockquote>\n${markdownToHtml(body.join("\n"))}\n</blockquote>`);
      continue;
    }
    if (/^\|.*\|\s*$/.test(l) && i + 1 < lines.length && /^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(lines[i + 1])) {
      const cells = (r: string) => r.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => inline(c.trim()));
      const head = cells(l);
      const rows: string[][] = [];
      for (i += 2; i < lines.length && /^\|.*\|\s*$/.test(lines[i]); i++) rows.push(cells(lines[i]));
      out.push(`<table>\n<thead><tr>${head.map((c) => `<th>${c}</th>`).join("")}</tr></thead>\n<tbody>\n${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n")}\n</tbody>\n</table>`);
      continue;
    }
    const li = /^(\s*)([-*+]|\d+[.)])\s+/.exec(l);
    if (li) {
      const ordered = /\d/.test(li[2]);
      const items: string[] = [];
      for (; i < lines.length; i++) {
        const m = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(lines[i]);
        if (m && /\d/.test(m[2]) === ordered && m[1].length <= li[1].length) items.push(m[3]);
        else if (lines[i].trim() && /^\s+/.test(lines[i]) && items.length) items[items.length - 1] += " " + lines[i].trim();
        else break;
      }
      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag}>\n${items.map((x) => { const t = /^\[([ xX])\]\s+(.*)$/.exec(x); return t ? `<li><input type="checkbox" disabled${t[1] !== " " ? " checked" : ""}> ${inline(t[2])}</li>` : `<li>${inline(x)}</li>`; }).join("\n")}\n</${tag}>`);
      continue;
    }
    const para: string[] = [];
    for (; i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|~~~|>|\s*([-*+]|\d+[.)])\s)/.test(lines[i]); i++) para.push(lines[i]);
    if (!para.length) { para.push(lines[i]); i++; }
    out.push(`<p>${inline(para.join("\n"))}</p>`);
  }
  return out.join("\n");
}

function safeUrl(u: string): string {
  return /^\s*(javascript|vbscript|data):/i.test(u) && !/^data:image\//i.test(u) ? "#" : u;
}

/** Escape text for a string literal or command in another language. */
export function escapeFor(s: string, lang: string): string {
  switch (lang) {
    case "js": return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    case "sql": return s.replace(/'/g, "''");
    case "shell": return `'${s.replace(/'/g, `'\\''`)}'`;
    case "csv": return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    case "python": return s.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
    case "html": return escHtml(s).replace(/'/g, "&#39;");
    case "url": return encodeURIComponent(s);
    default: return s;
  }
}

const IBAN_LEN: Record<string, number> = { AD: 24, AE: 23, AL: 28, AT: 20, AZ: 28, BA: 20, BE: 16, BG: 22, BH: 22, BR: 29, BY: 28, CH: 21, CR: 22, CY: 28, CZ: 24, DE: 22, DK: 18, DO: 28, EE: 20, EG: 29, ES: 24, FI: 18, FO: 18, FR: 27, GB: 22, GE: 22, GI: 23, GL: 18, GR: 27, GT: 28, HR: 21, HU: 28, IE: 22, IL: 23, IQ: 23, IS: 26, IT: 27, JO: 30, KW: 30, KZ: 20, LB: 28, LI: 21, LT: 20, LU: 20, LV: 21, MC: 27, MD: 24, ME: 22, MK: 19, MR: 27, MT: 31, MU: 30, NL: 18, NO: 15, PK: 24, PL: 28, PS: 29, PT: 25, QA: 29, RO: 24, RS: 22, SA: 24, SE: 24, SI: 19, SK: 24, SM: 27, TN: 24, TR: 26, UA: 29, VG: 24, XK: 20 };

/** ISO 13616 check: country length plus mod-97 = 1. */
export function checkIban(input: string): { ok: true; iban: string } | { ok: false; errTr: string; errEn: string } {
  const iban = input.replace(/[\s-]/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) return { ok: false, errTr: "biçim hatalı", errEn: "wrong format" };
  const want = IBAN_LEN[iban.slice(0, 2)];
  if (want && iban.length !== want) return { ok: false, errTr: `${want} karakter olmalı (${iban.length})`, errEn: `should be ${want} characters (${iban.length})` };
  const digits = (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let rem = 0;
  for (const ch of digits) rem = (rem * 10 + Number(ch)) % 97;
  return rem === 1 ? { ok: true, iban } : { ok: false, errTr: "kontrol basamakları tutmuyor", errEn: "check digits do not match" };
}

/** Turkish national ID: 11 digits, no leading 0, two check digits. Returns [tr, en] error or null. */
export function checkTcKimlik(x: string): [string, string] | null {
  if (!/^\d{11}$/.test(x)) return ["11 rakam olmalı", "must be 11 digits"];
  if (x[0] === "0") return ["0 ile başlayamaz", "cannot start with 0"];
  const d = [...x].map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8], even = d[1] + d[3] + d[5] + d[7];
  if ((((odd * 7 - even) % 10) + 10) % 10 !== d[9]) return ["10. hane tutmuyor", "10th digit does not match"];
  if (d.slice(0, 10).reduce((a, c) => a + c, 0) % 10 !== d[10]) return ["11. hane tutmuyor", "11th digit does not match"];
  return null;
}

export function luhn(d: string): boolean {
  let sum = 0;
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i]);
    if (i % 2) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
  }
  return sum % 10 === 0;
}

export function cardBrand(d: string): string {
  if (/^4/.test(d)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(d)) return "Mastercard";
  if (/^3[47]/.test(d)) return "American Express";
  if (/^9792/.test(d)) return "Troy";
  if (/^(6011|65|64[4-9])/.test(d)) return "Discover";
  if (/^35(2[89]|[3-8])/.test(d)) return "JCB";
  if (/^(5018|5020|5038|6304|6759|676[1-3])/.test(d)) return "Maestro";
  return "";
}
const MODE = (encTr = "Kodla", encEn = "Encode", decTr = "Çöz", decEn = "Decode") => ({
  key: "mode",
  kind: "choice" as const,
  label: L("İşlem", "Action"),
  default: "encode",
  options: [
    { value: "encode", label: L(encTr, encEn) },
    { value: "decode", label: L(decTr, decEn) },
  ],
});
const SAMPLE = L("Merhaba dünya! 🙂", "Hello world! 🙂");

const enc = new TextEncoder();
const utf8 = (bytes: Uint8Array, what: string) => {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error(`${what}: UTF-8`);
  }
};
/** Pull numbers in a given base out of text, accepting common prefixes and separators. */
function readBytes(text: string, base: 2 | 8 | 16): Uint8Array {
  const clean = text.replace(/0x|\\x|0b|0o|%/gi, " ").trim();
  if (!clean) return new Uint8Array();
  const digits = base === 16 ? "[0-9a-f]" : base === 8 ? "[0-7]" : "[01]";
  const width = base === 16 ? 2 : base === 8 ? 3 : 8;
  let tokens = clean.split(/[\s,;:-]+/).filter(Boolean);
  // A single unbroken run ("48656c6c6f") is split into fixed-width bytes.
  if (tokens.length === 1 && tokens[0].length > width) tokens = tokens[0].match(new RegExp(`.{1,${width}}`, "g")) ?? [];
  return Uint8Array.from(
    tokens.map((tk) => {
      if (!new RegExp(`^${digits}+$`, "i").test(tk)) throw new Error(`“${tk}”`);
      const n = parseInt(tk, base);
      if (n > 255) throw new Error(`“${tk}” > 255`);
      return n;
    }),
  );
}
const bytesOut = (t: string, base: number, width: number, p: Values) =>
  [...enc.encode(t)].map((x) => x.toString(base).padStart(width, "0")).map((s) => (b(p, "upper") ? s.toUpperCase() : s)).join(String(p.sep ?? " "));
const SEP = { key: "sep", kind: "choice" as const, label: L("Ayırıcı", "Separator"), default: " ", options: [{ value: " ", label: L("Boşluk", "Space") }, { value: "", label: L("Yok", "None") }, { value: ",", label: "," }, { value: "\n", label: L("Satır", "Line") }] };

/* ---------- Base32 (RFC 4648) ---------- */
const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
export function base32Encode(bytes: Uint8Array, pad = true): string {
  let bits = 0, value = 0, out = "";
  for (const x of bytes) {
    value = (value << 8) | x;
    bits += 8;
    while (bits >= 5) { out += B32[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  if (pad) while (out.length % 8) out += "=";
  return out;
}
export function base32Decode(text: string): Uint8Array {
  const s = text.toUpperCase().replace(/[\s=-]/g, "");
  const out: number[] = [];
  let bits = 0, value = 0;
  for (const c of s) {
    const i = B32.indexOf(c);
    if (i < 0) throw new Error(`“${c}”`);
    value = (value << 5) | i;
    bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return Uint8Array.from(out);
}

/* ---------- Morse (ITU + Turkish letters) ---------- */
const MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-", "+": ".-.-.", "-": "-....-", _: "..--.-", '"': ".-..-.", $: "...-..-", "@": ".--.-.",
  Ç: "-.-..", Ğ: "--.-.", Ö: "---.", Ş: ".--..", Ü: "..--", İ: "..",
};
const UNMORSE = Object.fromEntries(Object.entries(MORSE).filter(([k]) => k !== "İ").map(([k, v]) => [v, k]));
export function toMorse(t: string): string {
  return t.toLocaleUpperCase("tr").split(/\n/).map((line) => line.trim().split(/\s+/).map((w) => [...w].map((c) => MORSE[c] ?? "").filter(Boolean).join(" ")).join(" / ")).join("\n");
}
export function fromMorse(t: string): string {
  return t.split(/\n/).map((line) => line.trim().split(/\s*[/|]\s*|\s{3,}/).map((w) => w.split(/\s+/).filter(Boolean).map((c) => UNMORSE[c.replace(/[·•]/g, ".").replace(/[—–_]/g, "-")] ?? "�").join("")).join(" ")).join("\n");
}

/* ---------- Unicode ---------- */
const hex = (n: number, w = 4) => n.toString(16).toUpperCase().padStart(w, "0");
function category(c: string): string {
  const tests: [RegExp, string][] = [[/\p{Lu}/u, "Lu uppercase letter"], [/\p{Ll}/u, "Ll lowercase letter"], [/\p{L}/u, "L letter"], [/\p{Nd}/u, "Nd digit"], [/\p{N}/u, "N number"], [/\p{Zs}/u, "Zs space"], [/\p{P}/u, "P punctuation"], [/\p{Sm}/u, "Sm math symbol"], [/\p{Sc}/u, "Sc currency"], [/\p{Extended_Pictographic}/u, "So emoji"], [/\p{S}/u, "S symbol"], [/\p{M}/u, "M combining mark"], [/\p{Cf}/u, "Cf format (invisible)"], [/\p{Cc}/u, "Cc control"]];
  return tests.find(([re]) => re.test(c))?.[1] ?? "?";
}
export function inspectUnicode(t: string): string {
  return [...t]
    .map((c) => {
      const cp = c.codePointAt(0)!;
      const show = /\p{Cc}|\p{Cf}|\p{Zs}|\p{M}/u.test(c) ? `[${hex(cp)}]` : c;
      const u8 = [...enc.encode(c)].map((x) => hex(x, 2)).join(" ");
      const u16 = Array.from({ length: c.length }, (_, i) => hex(c.charCodeAt(i))).join(" ");
      return `${show}\tU+${hex(cp)}\tUTF-8: ${u8}\tUTF-16: ${u16}\t${category(c)}`;
    })
    .join("\n");
}
export function escapeUnicode(t: string, all: boolean, astral: "pair" | "brace"): string {
  return [...t]
    .map((c) => {
      const cp = c.codePointAt(0)!;
      if (!all && cp >= 0x20 && cp < 0x7f) return c;
      if (cp > 0xffff) return astral === "brace" ? `\\u{${hex(cp)}}` : [...Array(c.length)].map((_, i) => `\\u${hex(c.charCodeAt(i))}`).join("");
      return c === "\n" && !all ? c : `\\u${hex(cp)}`;
    })
    .join("");
}
export function unescapeUnicode(t: string): string {
  return t
    .replace(/\\u\{([0-9a-f]{1,6})\}|U\+([0-9a-f]{4,6})|\\x([0-9a-f]{2})|&#x([0-9a-f]+);/gi, (_, a, b2, c, d) => String.fromCodePoint(parseInt(a ?? b2 ?? c ?? d, 16)))
    .replace(/(?:\\u[0-9a-f]{4})+/gi, (m) => String.fromCharCode(...m.split("\\u").filter(Boolean).map((h) => parseInt(h, 16))));
}

/* ---------- URLs ---------- */
const TRACKERS = /^(utm_[a-z_]+|fbclid|gclid|gclsrc|dclid|gbraid|wbraid|msclkid|mc_[ce]id|igshid|igsh|si|_hsenc|_hsmi|mkt_tok|yclid|twclid|ttclid|li_fat_id|s_kwcid|ef_id|_ga|_gl|oly_[a-z_]+|vero_[a-z_]+|spm|scid|ref_src|ref_url)$/i;
export function cleanUrls(text: string, onlyUtm: boolean): string {
  return text.replace(/https?:\/\/[^\s<>"'`]+/g, (raw) => {
    try {
      const u = new URL(raw);
      for (const k of [...u.searchParams.keys()]) if (onlyUtm ? /^utm_/i.test(k) : TRACKERS.test(k)) u.searchParams.delete(k);
      let s = u.toString();
      if (!u.search) s = s.replace("?", "");
      return s;
    } catch {
      return raw;
    }
  });
}
export function parseUrl(text: string, locale: string): string {
  const tr = locale === "tr";
  const raw = text.trim();
  if (!raw) return "";
  let u: URL;
  try {
    u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
  } catch {
    throw new Error(tr ? "Geçerli bir adres değil" : "Not a valid URL");
  }
  const rows: [string, string][] = [
    [tr ? "Protokol" : "Protocol", u.protocol.replace(":", "")],
    [tr ? "Kullanıcı" : "Username", decodeURIComponent(u.username)],
    [tr ? "Parola" : "Password", u.password ? "••••" : ""],
    [tr ? "Alan adı" : "Host", u.hostname],
    ["Port", u.port || (tr ? `(varsayılan ${u.protocol === "https:" ? 443 : u.protocol === "http:" ? 80 : "-"})` : `(default ${u.protocol === "https:" ? 443 : u.protocol === "http:" ? 80 : "-"})`)],
    ["Origin", u.origin],
    [tr ? "Yol" : "Path", decodeURIComponent(u.pathname)],
    [tr ? "Sorgu" : "Query", u.search],
    [tr ? "Parça (#)" : "Fragment (#)", decodeURIComponent(u.hash)],
  ];
  const params = [...u.searchParams].map(([k, v]) => `  ${k} = ${v}`);
  return rows.filter(([, v]) => v).map(([k, v]) => `${k.padEnd(14)} ${v}`).join("\n") + (params.length ? `\n\n${tr ? "Parametreler" : "Parameters"} (${params.length})\n${params.join("\n")}` : "");
}

/* ---------- user agent ---------- */
export function parseUserAgent(ua: string, locale: string): string {
  const tr = locale === "tr";
  const s = ua.trim();
  if (!s) return "";
  const find = (list: [RegExp, string][]) => {
    for (const [re, name] of list) { const m = s.match(re); if (m) return `${name}${m[1] ? " " + m[1].replace(/_/g, ".") : ""}`; }
    return tr ? "bilinmiyor" : "unknown";
  };
  const browser = find([[/Edg(?:e|A|iOS)?\/([\d.]+)/, "Microsoft Edge"], [/OPR\/([\d.]+)/, "Opera"], [/SamsungBrowser\/([\d.]+)/, "Samsung Internet"], [/YaBrowser\/([\d.]+)/, "Yandex Browser"], [/Vivaldi\/([\d.]+)/, "Vivaldi"], [/Firefox\/([\d.]+)/, "Firefox"], [/FxiOS\/([\d.]+)/, "Firefox (iOS)"], [/CriOS\/([\d.]+)/, "Chrome (iOS)"], [/Chrome\/([\d.]+)/, "Chrome"], [/Version\/([\d.]+).*Safari/, "Safari"], [/MSIE ([\d.]+)|Trident.*rv:([\d.]+)/, "Internet Explorer"], [/curl\/([\d.]+)/, "curl"], [/(bot|crawler|spider)/i, "Bot"]]);
  const engine = find([[/Gecko\/\d+.*Firefox/, "Gecko"], [/AppleWebKit\/([\d.]+).*(Chrome|Edg|OPR)/, "Blink"], [/AppleWebKit\/([\d.]+)/, "WebKit"], [/Trident\/([\d.]+)/, "Trident"]]);
  const os = find([[/Windows NT 10/, "Windows 10/11"], [/Windows NT 6\.3/, "Windows 8.1"], [/Windows NT 6\.1/, "Windows 7"], [/iPhone OS ([\d_]+)/, "iOS"], [/iPad.*OS ([\d_]+)/, "iPadOS"], [/Mac OS X ([\d_]+)/, "macOS"], [/Android ([\d.]+)/, "Android"], [/CrOS/, "ChromeOS"], [/Linux/, "Linux"]]);
  const device = /iPad|Tablet|SM-T/.test(s) ? (tr ? "Tablet" : "Tablet") : /Mobi|iPhone|Android.*Mobile/.test(s) ? (tr ? "Telefon" : "Phone") : /bot|crawler|spider/i.test(s) ? "Bot" : (tr ? "Masaüstü" : "Desktop");
  const model = s.match(/;\s*([^;)]+)\s+Build\//)?.[1] ?? s.match(/\((iPhone|iPad|Macintosh)/)?.[1] ?? "";
  return [[tr ? "Tarayıcı" : "Browser", browser], [tr ? "Motor" : "Engine", engine], [tr ? "İşletim sistemi" : "OS", os], [tr ? "Cihaz" : "Device", device], [tr ? "Model" : "Model", model]]
    .filter(([, v]) => v).map(([k, v]) => `${k.padEnd(16)} ${v}`).join("\n");
}

/* ---------- semver & git ---------- */
export const SEMVER = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
export function parseGithubUrl(text: string, locale: string): string {
  const tr = locale === "tr";
  const s = text.trim();
  if (!s) return "";
  const m = s.match(/^(?:git@github\.com:|(?:https?|git|ssh):\/\/(?:[^@/]+@)?(?:www\.)?github\.com\/|github\.com\/|(?:https?:\/\/)?raw\.githubusercontent\.com\/)([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:\/(?:(tree|blob|commit|releases\/tag|raw)\/)?([^\s?#]*))?(?:[?#].*)?$/i);
  if (!m) throw new Error(tr ? "GitHub adresi tanınmadı" : "Not a recognised GitHub URL");
  const [, owner, repo, kind, rest = ""] = m;
  const isRaw = /raw\.githubusercontent/.test(s);
  const parts = rest.split("/").filter(Boolean);
  const branch = kind === "tree" || kind === "blob" || kind === "raw" || isRaw ? parts.shift() ?? "" : "";
  const path = parts.join("/");
  const ref = branch || "HEAD";
  const rows: [string, string][] = [
    [tr ? "Sahip" : "Owner", owner],
    [tr ? "Depo" : "Repository", repo],
    [tr ? "Dal / etiket" : "Branch / ref", branch],
    [tr ? "Yol" : "Path", path],
    ["", ""],
    [tr ? "Depo adresi" : "Repo URL", `https://github.com/${owner}/${repo}`],
    ["HTTPS clone", `https://github.com/${owner}/${repo}.git`],
    ["SSH clone", `git@github.com:${owner}/${repo}.git`],
    ["ZIP", `https://github.com/${owner}/${repo}/archive/${branch ? `refs/heads/${branch}` : "HEAD"}.zip`],
  ];
  if (path) rows.push([tr ? "Ham dosya" : "Raw file", `https://raw.githubusercontent.com/${owner}/${repo}/${ref}/${path}`], ["jsDelivr", `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${branch || "latest"}/${path}`]);
  return rows.filter(([k, v]) => !k || v).map(([k, v]) => (k ? `${k.padEnd(14)} ${v}` : "")).join("\n");
}

export function branchName(line: string, p: Values): string {
  const TRM: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", Ç: "c", Ğ: "g", Ö: "o", Ş: "s", Ü: "u" };
  const words = line.replace(/[çğıİöşüÇĞÖŞÜ]/g, (c) => TRM[c] ?? c).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const ticket = String(p.ticket ?? "").trim().replace(/\s+/g, "-");
  const prefix = (p.type === "none" ? "" : `${p.type}/`) + (ticket ? `${ticket}-` : "");
  return (prefix + words).slice(0, Number(p.max) || 60).replace(/-+$/, "");
}

/* ---------- the operations ---------- */

export const OPS = {
  "base64-decode": {
    sample: L("TWVyaGFiYSBkw7xueWEhIPCfmYI=", "SGVsbG8gd29ybGQhIPCfmYI="),
    fn: (t) => {
      try { return decodeBase64(t); } catch { throw new Error("Base64"); }
    },
  },
  "url-decoder": { sample: L("https://ornek.com/ara?q=%C3%A7i%C3%A7ek%20bah%C3%A7esi&s=2", "https://example.com/search?q=caf%C3%A9%20au%20lait&p=2"), fn: (t) => urlCode(t, "decode") },
  "html-entities": {
    params: [{ key: "scope", kind: "choice", label: L("Neler kodlansın", "What to encode"), default: "special", options: [{ value: "special", label: L("Yalnızca & < > \" '", "Only & < > \" '") }, { value: "nonascii", label: L("Bunlar + ASCII dışı her şey", "These + all non-ASCII") }] }],
    sample: L('<a href="/ara?q=çay&tür=yeşil">Çay & kahve</a>', '<a href="/search?q=tea&type=green">Tea & café</a>'),
    fn: (t, p) => {
      let s = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
      if (p.scope === "nonascii") s = [...s].map((c) => (c.codePointAt(0)! > 126 ? `&#x${c.codePointAt(0)!.toString(16).toUpperCase()};` : c)).join("");
      return s;
    },
  },
  "html-decode": { sample: L("&lt;p&gt;Fiyat: 5&nbsp;&euro; &amp; &#x1F642; &quot;indirim&quot;&lt;/p&gt;", "&lt;p&gt;Price: 5&nbsp;&euro; &amp; &#x1F642; &quot;sale&quot;&lt;/p&gt;"), fn: (t) => decodeEntities(t) },
  "hex-encoder": {
    params: [SEP, { key: "upper", kind: "toggle", label: L("Büyük harf", "Uppercase"), default: false }],
    sample: SAMPLE,
    fn: (t, p) => bytesOut(t, 16, 2, p),
  },
  "hex-decoder": { sample: L("4d 65 72 68 61 62 61 20 64 c3 bc 6e 79 61", "48 65 6c 6c 6f 20 77 6f 72 6c 64"), fn: (t) => utf8(readBytes(t, 16), "Hex") },
  "binary-converter": {
    params: [MODE("Metin → ikili", "Text → binary", "İkili → metin", "Binary → text"), SEP],
    sample: L("Merhaba", "Hello"),
    fn: (t, p) => (p.mode === "decode" ? utf8(readBytes(t, 2), "Binary") : bytesOut(t, 2, 8, p)),
  },
  "octal-converter": {
    params: [MODE("Metin → sekizlik", "Text → octal", "Sekizlik → metin", "Octal → text"), SEP],
    sample: L("Merhaba", "Hello"),
    fn: (t, p) => (p.mode === "decode" ? utf8(readBytes(t, 8), "Octal") : bytesOut(t, 8, 3, p)),
  },
  "ascii-converter": {
    params: [MODE("Metin → kod", "Text → codes", "Kod → metin", "Codes → text"), SEP],
    sample: L("Merhaba!", "Hello!"),
    fn: (t, p) => {
      if (p.mode === "decode") {
        const nums = t.match(/\d+/g) ?? [];
        return String.fromCodePoint(...nums.map((n) => { const v = Number(n); if (v > 0x10ffff) throw new Error(n); return v; }));
      }
      return [...t].map((c) => c.codePointAt(0)).join(String(p.sep));
    },
  },
  "unicode-converter": {
    params: [
      MODE("Metin → \\u kaçış", "Text → \\u escapes", "Kaçış → metin", "Escapes → text"),
      { key: "all", kind: "toggle", label: L("ASCII harfleri de kaçışla", "Escape ASCII too"), default: false },
      { key: "astral", kind: "choice", label: L("Emoji biçimi", "Emoji form"), default: "pair", options: [{ value: "pair", label: "\\uD83D\\uDE42" }, { value: "brace", label: "\\u{1F642}" }] },
    ],
    sample: L("Çay ☕ ve şeker 🙂", "Café ☕ and cake 🙂"),
    fn: (t, p) => (p.mode === "decode" ? unescapeUnicode(t) : escapeUnicode(t, b(p, "all"), p.astral as "pair" | "brace")),
  },
  "code-point-converter": {
    params: [MODE("Metin → U+", "Text → U+", "U+ → metin", "U+ → text")],
    sample: L("Ağ 🙂", "Hi 🙂"),
    fn: (t, p) => (p.mode === "decode" ? (t.match(/(?:U\+|0x)?[0-9a-f]{2,6}/gi) ?? []).map((h) => String.fromCodePoint(parseInt(h.replace(/U\+|0x/i, ""), 16))).join("") : [...t].map((c) => `U+${hex(c.codePointAt(0)!)}`).join(" ")),
  },
  "base32-encoder": {
    params: [MODE(), { key: "pad", kind: "toggle", label: L("= dolgusu ekle", "Add = padding"), default: true }],
    sample: SAMPLE,
    fn: (t, p) => (p.mode === "decode" ? utf8(base32Decode(t), "Base32") : base32Encode(enc.encode(t), b(p, "pad"))),
  },
  rot13: {
    params: [{ key: "kind", kind: "choice", label: L("Şifre", "Cipher"), default: "rot13", options: [{ value: "rot13", label: L("ROT13 (harfler)", "ROT13 (letters)") }, { value: "rot47", label: L("ROT47 (harf, rakam, sembol)", "ROT47 (letters, digits, symbols)") }, { value: "rot5", label: L("ROT13 + ROT5 rakamlar", "ROT13 + ROT5 digits") }] }],
    mono: false,
    sample: L("Gizli mesaj: Saat 18:30'da buluşalım!", "Secret message: meet at 18:30!"),
    fn: (t, p) =>
      p.kind === "rot47"
        ? t.replace(/[!-~]/g, (c) => String.fromCharCode(33 + ((c.charCodeAt(0) + 14) % 94)))
        : t.replace(/[a-z]/gi, (c) => { const base = c <= "Z" ? 65 : 97; return String.fromCharCode(base + ((c.charCodeAt(0) - base + 13) % 26)); }).replace(/\d/g, (d) => (p.kind === "rot5" ? String((Number(d) + 5) % 10) : d)),
  },
  "morse-code": {
    params: [MODE("Metin → Mors", "Text → Morse", "Mors → metin", "Morse → text")],
    sample: L("SOS Merhaba", "SOS Hello"),
    fn: (t, p) => (p.mode === "decode" ? fromMorse(t) : toMorse(t)),
  },
  "unicode-inspector": { sample: L("Aç 🙂​–", "Aé 🙂​–"), fn: (t) => inspectUnicode(t) },
  "regex-escape": { sample: L("fiyat: $5.99 (indirimli?) [yeni]", "price: $5.99 (sale?) [new]"), fn: (t) => t.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&") },
  "regex-splitter": {
    params: [
      { key: "pattern", kind: "text", label: L("Düzenli ifade", "Pattern"), default: "[,;]\\s*", mono: true },
      { key: "flags", kind: "text", label: L("Bayraklar", "Flags"), default: "u", mono: true },
      { key: "trim", kind: "toggle", label: L("Parçaları kırp, boşları at", "Trim parts, drop empty ones"), default: true },
    ],
    sample: L("elma, armut;kiraz ;  muz,, çilek", "apple, pear;cherry ;  banana,, kiwi"),
    fn: (t, p) => {
      const parts = t.split(new RegExp(String(p.pattern), String(p.flags).replace(/g/g, "")));
      return (b(p, "trim") ? parts.map((x) => x?.trim()).filter(Boolean) : parts).join("\n");
    },
  },
  "regex-match-extractor": {
    params: [
      { key: "pattern", kind: "text", label: L("Düzenli ifade", "Pattern"), default: "(\\d{4})-(\\d{2})-(\\d{2})", mono: true },
      { key: "flags", kind: "text", label: L("Bayraklar", "Flags"), default: "u", mono: true },
      { key: "group", kind: "number", label: L("Grup (0 = tamamı)", "Group (0 = whole match)"), default: 0, min: 0, max: 99 },
      { key: "unique", kind: "toggle", label: L("Tekrarları çıkar", "Remove duplicates"), default: false },
    ],
    sample: L("Fatura 2026-03-14 tarihli, ödeme 2026-04-01'de, iade 2026-03-14.", "Invoice dated 2026-03-14, paid 2026-04-01, refund 2026-03-14."),
    fn: (t, p) => {
      const re = new RegExp(String(p.pattern), String(p.flags).replace(/g/g, "") + "g");
      const out = [...t.matchAll(re)].map((m) => m[Number(p.group)] ?? "");
      return (b(p, "unique") ? [...new Set(out)] : out).join("\n");
    },
  },
  "url-parser": { sample: L("https://kullanici@ornek.com:8080/blog/yazi?id=42&etiket=%C3%A7ay#yorumlar", "https://user@example.com:8080/blog/post?id=42&tag=caf%C3%A9#comments"), fn: (t, _p, l) => parseUrl(t, l) },
  "query-string-parser": {
    params: [{ key: "format", kind: "choice", label: L("Çıktı", "Output"), default: "lines", options: [{ value: "lines", label: "key = value" }, { value: "json", label: "JSON" }] }],
    sample: L("https://ornek.com/ara?q=%C3%A7i%C3%A7ek&renk=k%C4%B1rm%C4%B1z%C4%B1&renk=mavi&sayfa=2", "https://example.com/search?q=t%C3%A9a&color=red&color=blue&page=2"),
    fn: (t, p) => {
      const s = t.trim();
      const qs = s.includes("?") ? s.slice(s.indexOf("?") + 1).split("#")[0] : s.replace(/^#/, "");
      const params = new URLSearchParams(qs);
      if (p.format === "json") {
        const o: Record<string, string | string[]> = {};
        for (const [k, v] of params) o[k] = k in o ? [...([] as string[]).concat(o[k]), v] : v;
        return JSON.stringify(o, null, 2);
      }
      return [...params].map(([k, v]) => `${k} = ${v}`).join("\n");
    },
  },
  "url-cleaner": { sample: L("https://ornek.com/urun?id=7&utm_source=ig&utm_medium=social&fbclid=IwAR0abc&gclid=xyz", "https://example.com/item?id=7&utm_source=ig&utm_medium=social&fbclid=IwAR0abc&gclid=xyz"), fn: (t) => cleanUrls(t, false) },
  "utm-cleaner": { sample: L("https://ornek.com/kampanya?ref=bulten&utm_source=mail&utm_campaign=kis", "https://example.com/sale?ref=newsletter&utm_source=mail&utm_campaign=winter"), fn: (t) => cleanUrls(t, true) },
  "user-agent": { sample: L("Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 Edg/124.0.0.0"), fn: (t, _p, l) => parseUserAgent(t, l) },
  "semver-parser": {
    sample: L("v2.14.0-beta.3+build.512", "v2.14.0-beta.3+build.512"),
    fn: (t, _p, l) =>
      t.split(/\n/).filter((x) => x.trim()).map((v) => {
        const m = v.trim().match(SEMVER);
        if (!m) return `${v.trim()}  ✗ ${l === "tr" ? "geçerli SemVer değil" : "not valid SemVer"}`;
        const [, maj, min, pat, pre, build] = m;
        return `${v.trim()}  ✓\n  major ${maj} · minor ${min} · patch ${pat}${pre ? ` · pre-release ${pre}` : ""}${build ? ` · build ${build}` : ""}`;
      }).join("\n"),
  },
  "github-url-parser": { sample: L("https://github.com/vercel/next.js/blob/canary/packages/next/package.json", "https://github.com/vercel/next.js/blob/canary/packages/next/package.json"), fn: (t, _p, l) => parseGithubUrl(t, l) },
  "git-branch-name": {
    params: [
      { key: "type", kind: "choice", label: L("Tür", "Type"), default: "feature", options: ["feature", "fix", "hotfix", "chore", "docs", "refactor", "release", "none"].map((v) => ({ value: v, label: v === "none" ? L("Yok", "None") : v })) },
      { key: "ticket", kind: "text", label: L("Kayıt no (isteğe bağlı)", "Ticket (optional)"), default: "PROJ-142", mono: true },
      { key: "max", kind: "number", label: L("En fazla karakter", "Max length"), default: 60, min: 10, max: 200 },
    ],
    sample: L("Ödeme sayfasında İngilizce para birimi hatası düzeltilsin", "Fix currency rounding on the checkout page"),
    fn: (t, p) => t.split(/\n/).filter((x) => x.trim()).map((line) => branchName(line, p)).join("\n"),
  },
  "sql-in-clause": {
    params: [
      { key: "quote", kind: "choice", label: L("Tırnak", "Quotes"), default: "auto", options: [{ value: "auto", label: L("Otomatik (sayılar tırnaksız)", "Auto (numbers unquoted)") }, { value: "single", label: "'…'" }, { value: "none", label: L("Yok", "None") }] },
      { key: "column", kind: "text", label: L("Sütun adı (isteğe bağlı)", "Column (optional)"), default: "id", mono: true },
      { key: "unique", kind: "toggle", label: L("Tekrarları çıkar", "Remove duplicates"), default: true },
    ],
    sample: L("1042\n1043\n1050\n1042", "1042\n1043\n1050\n1042"),
    fn: (t, p) => {
      let vals = t.split(/[\n,;\t]+/).map((v) => v.trim().replace(/^['"]|['"]$/g, "")).filter(Boolean);
      if (b(p, "unique")) vals = [...new Set(vals)];
      const q = (v: string) => (p.quote === "none" || (p.quote === "auto" && /^-?\d+(\.\d+)?$/.test(v)) ? v : `'${v.replace(/'/g, "''")}'`);
      const list = `(${vals.map(q).join(", ")})`;
      return String(p.column).trim() ? `${String(p.column).trim()} IN ${list}` : `IN ${list}`;
    },
  },
  "iban-validator": {
    params: [{ key: "format", kind: "toggle", label: L("Geçerli IBAN'ları 4'lü gruplarla yaz", "Print valid IBANs in groups of 4"), default: true }],
    sample: L("TR33 0006 1005 1978 6457 8413 26\nTR330006100519786457841327\nDE89370400440532013000\nGB82WEST12345698765432", "GB82 WEST 1234 5698 7654 32\nDE89370400440532013000\nTR33 0006 1005 1978 6457 8413 26\nGB82WEST12345698765431"),
    fn: (t, p, l) => t.split(/\r?\n/).filter((x) => x.trim()).map((line) => {
      const r = checkIban(line);
      const tr = l === "tr";
      if (!r.ok) return `✗ ${line.trim()} — ${tr ? r.errTr : r.errEn}`;
      const shown = b(p, "format") ? r.iban.replace(/(.{4})/g, "$1 ").trim() : r.iban;
      const bank = r.iban.startsWith("TR") ? ` · ${tr ? "banka kodu" : "bank code"} ${r.iban.slice(4, 9)}` : "";
      return `✓ ${shown} — ${r.iban.slice(0, 2)}${bank}`;
    }).join("\n"),
  },
  "tc-kimlik-validator": {
    sample: L("10000000146\n12345678901\n00000000000", "10000000146\n12345678901\n00000000000"),
    fn: (t, _p, l) => t.split(/\r?\n/).filter((x) => x.trim()).map((line) => {
      const err = checkTcKimlik(line.trim());
      return err ? `✗ ${line.trim()} — ${l === "tr" ? err[0] : err[1]}` : `✓ ${line.trim()}`;
    }).join("\n"),
  },
  "luhn-validator": {
    sample: L("4111 1111 1111 1111\n5500 0000 0000 0004\n3400 0000 0000 009\n4111 1111 1111 1112", "4111 1111 1111 1111\n5500 0000 0000 0004\n3400 0000 0000 009\n4111 1111 1111 1112"),
    fn: (t, _p, l) => t.split(/\r?\n/).filter((x) => x.trim()).map((line) => {
      const d = line.replace(/[\s-]/g, "");
      if (!/^\d{8,19}$/.test(d)) return `✗ ${line.trim()} — ${l === "tr" ? "8–19 rakam olmalı" : "must be 8–19 digits"}`;
      const brand = cardBrand(d);
      return luhn(d) ? `✓ ${line.trim()}${brand ? ` — ${brand}` : ""}` : `✗ ${line.trim()} — ${l === "tr" ? "kontrol basamağı tutmuyor" : "check digit does not match"}`;
    }).join("\n"),
  },
  "markdown-to-html": {
    params: [{ key: "page", kind: "toggle", label: L("Tam HTML sayfası olarak", "As a full HTML page"), default: false }],
    sample: L("# Başlık\n\nBu **kalın**, bu *eğik* ve bu `kod`.\n\n- [x] Biten iş\n- Bağlantı: [Stayin](https://example.com)\n\n> Alıntı\n\n| Ad | Puan |\n| --- | ---: |\n| Ayşe | 92 |", "# Title\n\nThis is **bold**, *italic* and `code`.\n\n- [x] Done task\n- Link: [Stayin](https://example.com)\n\n> Quote\n\n| Name | Score |\n| --- | ---: |\n| Ada | 92 |"),
    fn: (t, p) => {
      const body = markdownToHtml(t);
      return b(p, "page") ? `<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${escHtml(/^#\s+(.*)$/m.exec(t)?.[1] ?? "Document")}</title>\n</head>\n<body>\n${body}\n</body>\n</html>` : body;
    },
    out: { name: "document.html", type: "text/html" },
  },
  "string-escape": {
    params: [{ key: "lang", kind: "choice", label: L("Hedef", "Target"), default: "js", options: [{ value: "js", label: "JavaScript / JSON / Java / C#" }, { value: "python", label: "Python" }, { value: "sql", label: "SQL" }, { value: "shell", label: L("Kabuk (bash)", "Shell (bash)") }, { value: "csv", label: "CSV" }, { value: "html", label: "HTML" }, { value: "url", label: "URL" }] }, { key: "lines", kind: "toggle", label: L("Her satırı ayrı kaçır", "Escape each line separately"), default: false }],
    sample: L("Ali'nin \"ilk\" satırı\nikinci\tsatır \\ yol", "Ada's \"first\" line\nsecond\tline \\ path"),
    fn: (t, p) => (b(p, "lines") ? t.split(/\r?\n/).map((l) => escapeFor(l, String(p.lang))).join("\n") : escapeFor(t, String(p.lang))),
  },
  "line-endings": {
    params: [{ key: "to", kind: "choice", label: L("Dönüştür", "Convert to"), default: "lf", options: [{ value: "lf", label: "LF (Linux, macOS)" }, { value: "crlf", label: "CRLF (Windows)" }, { value: "cr", label: L("CR (eski Mac)", "CR (classic Mac)") }] }, { key: "bom", kind: "toggle", label: L("Baştaki BOM'u kaldır", "Remove leading BOM"), default: true }, { key: "final", kind: "toggle", label: L("Sonda tek satır sonu bırak", "End with one newline"), default: true }],
    sample: L("birinci satır\r\nikinci satır\rüçüncü satır\n", "first line\r\nsecond line\rthird line\n"),
    fn: (t, p) => {
      const eol = ({ lf: "\n", crlf: "\r\n", cr: "\r" } as Record<string, string>)[String(p.to)] ?? "\n";
      let x = b(p, "bom") ? t.replace(/^\uFEFF/, "") : t;
      x = x.replace(/\r\n?|\n/g, "\n");
      if (b(p, "final")) x = x.replace(/\n*$/, "\n");
      return x.replace(/\n/g, eol);
    },
    out: { name: "text.txt", type: "text/plain" },
  },
  "tabs-spaces": {
    params: [{ key: "to", kind: "choice", label: L("Dönüştür", "Convert"), default: "spaces", options: [{ value: "spaces", label: L("Sekme → boşluk", "Tabs → spaces") }, { value: "tabs", label: L("Boşluk → sekme (satır başı)", "Spaces → tabs (leading)") }] }, { key: "size", kind: "number", label: L("Sekme genişliği", "Tab width"), default: 4, min: 1, max: 16 }],
    sample: L("function selam() {\n\tif (x) {\n\t\treturn 1;\n\t}\n}", "function hello() {\n\tif (x) {\n\t\treturn 1;\n\t}\n}"),
    fn: (t, p) => {
      const w = Number(p.size);
      return t.split("\n").map((line) => {
        if (p.to === "tabs") return line.replace(/^ +/, (sp) => "\t".repeat(Math.floor(sp.length / w)) + " ".repeat(sp.length % w));
        let col = 0, out = "";
        for (const ch of line) { if (ch === "\t") { const n = w - (col % w); out += " ".repeat(n); col += n; } else { out += ch; col++; } }
        return out;
      }).join("\n");
    },
  },
  "number-formatter": {
    params: [
      { key: "style", kind: "choice", label: L("Biçim", "Format"), default: "tr", options: [{ value: "tr", label: "1.234.567,89 (TR)" }, { value: "en", label: "1,234,567.89 (EN)" }, { value: "de-CH", label: "1’234’567.89 (CH)" }, { value: "fr", label: "1 234 567,89 (FR)" }, { value: "plain", label: L("1234567.89 (ayırıcısız)", "1234567.89 (plain)") }, { value: "compact", label: L("1,2 Mn (kısa)", "1.2M (compact)") }] },
      { key: "dec", kind: "number", label: L("Ondalık basamak (-1 = olduğu gibi)", "Decimals (-1 = as is)"), default: 2, min: -1, max: 10 },
    ],
    sample: L("1234567,891\n-0,5\n1.000.000\n42", "1234567.891\n-0.5\n1,000,000\n42"),
    fn: (t, p, l) => t.split(/\r?\n/).map((line) => {
      const raw = line.trim();
      if (!raw) return line;
      const n = parseLooseNumber(raw);
      if (n === null) return `${raw}  ← ${l === "tr" ? "sayı değil" : "not a number"}`;
      const d = Number(p.dec);
      const opt: Intl.NumberFormatOptions = d >= 0 ? { minimumFractionDigits: d, maximumFractionDigits: d } : { maximumFractionDigits: 10 };
      if (p.style === "plain") return d >= 0 ? n.toFixed(d) : String(n);
      if (p.style === "compact") return new Intl.NumberFormat(l, { notation: "compact", maximumFractionDigits: Math.max(0, Math.min(d, 2)) }).format(n);
      return new Intl.NumberFormat(String(p.style), opt).format(n);
    }).join("\n"),
  },
  "caesar-cipher": {
    params: [MODE("Şifrele", "Encrypt", "Çöz", "Decrypt"), { key: "shift", kind: "number", label: L("Kaydırma", "Shift"), default: 3, min: 0, max: 28 }, ALPHA_PARAM],
    sample: L("Veni, vidi, vici.", "Veni, vidi, vici."),
    fn: (t, p) => shiftLetters(t, [Number(p.shift)], p.alpha as "en" | "tr", p.mode === "decode" ? -1 : 1),
  },
  "vigenere-cipher": {
    params: [MODE("Şifrele", "Encrypt", "Çöz", "Decrypt"), { key: "key", kind: "text", label: L("Anahtar kelime", "Keyword"), default: "LIMON", mono: true }, ALPHA_PARAM],
    sample: L("Saldırı şafakta başlıyor", "Attack at dawn"),
    fn: (t, p, l) => {
      const alpha = p.alpha as "en" | "tr", a = [...ALPHA[alpha]], loc = alpha === "tr" ? "tr" : "en";
      const shifts = [...String(p.key).toLocaleLowerCase(loc)].map((c) => a.indexOf(c)).filter((i) => i >= 0);
      if (!shifts.length) throw new Error(l === "tr" ? "Anahtar en az bir harf içermeli." : "The key needs at least one letter.");
      return shiftLetters(t, shifts, alpha, p.mode === "decode" ? -1 : 1);
    },
  },
  "atbash-cipher": {
    params: [ALPHA_PARAM],
    sample: L("Gizli mesaj", "Secret message"),
    fn: (t, p) => atbash(t, p.alpha as "en" | "tr"),
  },
} satisfies Record<string, Op>;

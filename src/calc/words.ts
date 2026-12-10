/** Numbers to words in Turkish and English, plus currency "amount in words" and Roman numerals. */

const TR_ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
const TR_TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
const TR_SCALE = ["", "bin", "milyon", "milyar", "trilyon", "katrilyon"];
const EN_ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const EN_SCALE = ["", "thousand", "million", "billion", "trillion", "quadrillion"];

function trUnder1000(n: number): string {
  const h = Math.floor(n / 100), r = n % 100;
  return [h === 0 ? "" : h === 1 ? "yüz" : `${TR_ONES[h]} yüz`, TR_TENS[Math.floor(r / 10)], TR_ONES[r % 10]].filter(Boolean).join(" ");
}
function enUnder1000(n: number): string {
  const h = Math.floor(n / 100), r = n % 100;
  const rest = r < 20 ? EN_ONES[r] : EN_TENS[Math.floor(r / 10)] + (r % 10 ? `-${EN_ONES[r % 10]}` : "");
  return [h ? `${EN_ONES[h]} hundred` : "", rest].filter(Boolean).join(" ");
}

/** Integer to words. Works up to 10^18 − 1 using BigInt. */
export function intToWords(value: bigint, locale: "tr" | "en"): string {
  if (value === BigInt(0)) return locale === "tr" ? "sıfır" : "zero";
  const neg = value < BigInt(0);
  let v = neg ? -value : value;
  const groups: number[] = [];
  while (v > BigInt(0)) { groups.push(Number(v % BigInt(1000))); v /= BigInt(1000); }
  if (groups.length > 6) throw new Error("too large");
  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (!g) continue;
    if (locale === "tr") parts.push(i === 1 && g === 1 ? "bin" : [trUnder1000(g), TR_SCALE[i]].filter(Boolean).join(" "));
    else parts.push([enUnder1000(g), EN_SCALE[i]].filter(Boolean).join(" "));
  }
  return (neg ? (locale === "tr" ? "eksi " : "minus ") : "") + parts.join(" ");
}

/** Accepts 1.234.567,89 and 1,234,567.89 alike: the last separator followed by 1–2 digits (or any lone one not followed by exactly 3) is the decimal point. */
export function normalizeNumber(input: string): string {
  const x = input.trim().replace(/[\s_']/g, "");
  const seps = x.match(/[.,]/g) ?? [];
  if (!seps.length) return x;
  const last = Math.max(x.lastIndexOf("."), x.lastIndexOf(","));
  const tail = x.slice(last + 1);
  const decimal = new Set(seps).size === 2 || (seps.length === 1 && tail.length !== 3);
  return decimal ? x.slice(0, last).replace(/[.,]/g, "") + "." + tail : x.replace(/[.,]/g, "");
}

/** "1234.56" -> words with the decimal part read digit-group-wise ("virgül elli altı" / "point five six"). */
export function numberToWords(input: string, locale: "tr" | "en"): string {
  const s = normalizeNumber(input);
  const m = s.match(/^(-?)(\d+)(?:\.(\d+))?$/);
  if (!m) throw new Error("NaN");
  let out = intToWords(BigInt(m[1] + m[2]), locale);
  if (m[1] === "-" && m[2].replace(/0/g, "") === "") out = (locale === "tr" ? "eksi " : "minus ") + out;
  if (m[3]) {
    out += locale === "tr" ? ` virgül ${m[3].match(/^0+/)?.[0].split("").map(() => "sıfır").join(" ") ?? ""} ${intToWords(BigInt(m[3]), "tr")}`.replace(/\s+/g, " ") : ` point ${m[3].split("").map((d) => (d === "0" ? "zero" : EN_ONES[Number(d)])).join(" ")}`;
  }
  return out;
}

export const CURRENCIES = {
  TRY: { tr: ["Türk lirası", "kuruş"], en: ["Turkish lira", "kuruş"] },
  USD: { tr: ["ABD doları", "sent"], en: ["US dollars", "cents"] },
  EUR: { tr: ["avro", "sent"], en: ["euros", "cents"] },
  GBP: { tr: ["sterlin", "peni"], en: ["pounds", "pence"] },
} as const;

/** Cheque / invoice style: "bin iki yüz otuz dört Türk lirası elli kuruş". Turkish invoices write it joined and prefixed "Yalnız". */
export function amountInWords(input: string, cur: keyof typeof CURRENCIES, locale: "tr" | "en", joined = false): string {
  const s = normalizeNumber(input);
  const m = s.match(/^(\d+)(?:\.(\d{1,2})\d*)?$/);
  if (!m) throw new Error("NaN");
  const [major, minor] = CURRENCIES[cur][locale];
  const cents = m[2] ? Number(m[2].padEnd(2, "0")) : 0;
  const w = (x: bigint) => (joined && locale === "tr" ? intToWords(x, "tr").replace(/ /g, "") : intToWords(x, locale));
  let out = `${w(BigInt(m[1]))} ${major}`;
  if (cents) out += `${locale === "en" ? " and" : ""} ${w(BigInt(cents))} ${minor}`;
  if (locale === "en") out = out.replace(/^one US dollars/, "one US dollar").replace(/^one euros/, "one euro").replace(/^one pounds/, "one pound").replace(/ one cents$/, " one cent");
  return joined && locale === "tr" ? `Yalnız ${out}` : out;
}

const ROMAN: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
export function toRoman(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 3999) throw new Error("1–3999");
  let out = "";
  for (const [v, s] of ROMAN) while (n >= v) { out += s; n -= v; }
  return out;
}
export function fromRoman(s: string): number {
  const t = s.trim().toUpperCase();
  if (!/^[MDCLXVI]+$/.test(t)) throw new Error("roman");
  let n = 0;
  for (let i = 0; i < t.length; i++) {
    const v = ROMAN.find(([, r]) => r === t[i])![0], next = ROMAN.find(([, r]) => r === t[i + 1])?.[0] ?? 0;
    n += v < next ? -v : v;
  }
  if (toRoman(n) !== t) throw new Error("non-canonical");
  return n;
}

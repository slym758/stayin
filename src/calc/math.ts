import { fmt, n, s, t, type Calc, type Locale, type Values } from "./types";
import { amountInWords, CURRENCIES, fromRoman, numberToWords, toRoman } from "./words";

const num = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d });
const list = (key: string, tr: string, en: string, d: string) => ({ key, kind: "text" as const, label: { tr, en }, default: d, area: true, mono: true });
const nums = (v: Values, k: string) => String(v[k]).split(/[\s,;]+/).map((x) => x.trim()).filter(Boolean).map(Number).filter(Number.isFinite);
const f = (x: number, l: Locale, d = 6) => fmt(x, l, d);

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
function factorize(x: number): [number, number][] {
  const out: [number, number][] = [];
  for (let p = 2; p * p <= x; p += p === 2 ? 1 : 2) { let e = 0; while (x % p === 0) { x /= p; e++; } if (e) out.push([p, e]); }
  if (x > 1) out.push([x, 1]);
  return out;
}
const isPrime = (x: number) => { if (x < 2) return false; if (x % 2 === 0) return x === 2; for (let p = 3; p * p <= x; p += 2) if (x % p === 0) return false; return true; };
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (e: number) => (e === 1 ? "" : String(e).split("").map((d) => SUP[Number(d)]).join(""));

/** Sample statistics used by several tools. */
export function stats(xs: number[]) {
  const a = [...xs].sort((p, q) => p - q), N = a.length;
  const sum = a.reduce((p, q) => p + q, 0), mean = sum / N;
  const q = (p: number) => { const i = (N - 1) * p, lo = Math.floor(i); return a[lo] + (a[Math.min(N - 1, lo + 1)] - a[lo]) * (i - lo); };
  const ss = a.reduce((p, x) => p + (x - mean) ** 2, 0);
  const counts = new Map<number, number>();
  for (const x of a) counts.set(x, (counts.get(x) ?? 0) + 1);
  const top = Math.max(...counts.values());
  const mode = top > 1 ? [...counts].filter(([, c]) => c === top).map(([x]) => x) : [];
  return { N, sum, mean, median: q(0.5), q1: q(0.25), q3: q(0.75), min: a[0], max: a[N - 1], range: a[N - 1] - a[0], varP: ss / N, varS: N > 1 ? ss / (N - 1) : NaN, sdP: Math.sqrt(ss / N), sdS: N > 1 ? Math.sqrt(ss / (N - 1)) : NaN, mode, geo: a.every((x) => x > 0) ? Math.exp(a.reduce((p, x) => p + Math.log(x), 0) / N) : NaN, harm: a.every((x) => x > 0) ? N / a.reduce((p, x) => p + 1 / x, 0) : NaN };
}

export const CALCS = {
  "average-calculator": {
    fields: [list("xs", "Sayılar (virgül, boşluk ya da satırla)", "Numbers (comma, space or line separated)", "12, 15, 15, 18, 22, 30")],
    compute: (v, l) => {
      const x = nums(v, "xs");
      if (!x.length) return { error: t(l, "En az bir sayı yaz.", "Enter at least one number.") };
      const st = stats(x);
      return { main: [[t(l, "Ortalama", "Mean"), f(st.mean, l)], [t(l, "Medyan", "Median"), f(st.median, l)]], rows: [[t(l, "Tepe değer (mod)", "Mode"), st.mode.length ? st.mode.map((m) => f(m, l)).join(", ") : "—"], [t(l, "Toplam", "Sum"), f(st.sum, l)], [t(l, "Adet", "Count"), String(st.N)], [t(l, "En küçük / en büyük", "Min / max"), `${f(st.min, l)} / ${f(st.max, l)}`], [t(l, "Geometrik ortalama", "Geometric mean"), f(st.geo, l)], [t(l, "Harmonik ortalama", "Harmonic mean"), f(st.harm, l)]] };
    },
  },
  "weighted-average": {
    fields: [list("xs", "Değer ve ağırlık (her satıra: değer ağırlık)", "Value and weight (one pair per line: value weight)", "85 4\n70 3\n92 2\n60 1")],
    compute: (v, l) => {
      const pairs = String(v.xs).split("\n").map((r) => r.trim().split(/[\s,;]+/).map(Number)).filter((p) => p.length >= 2 && p.every(Number.isFinite));
      const W = pairs.reduce((a, [, w]) => a + w, 0);
      if (!pairs.length || !W) return { error: t(l, "Her satıra bir değer ve ağırlık yaz.", "Enter a value and a weight on each line.") };
      return { main: [[t(l, "Ağırlıklı ortalama", "Weighted average"), f(pairs.reduce((a, [x, w]) => a + x * w, 0) / W, l)]], rows: [[t(l, "Toplam ağırlık", "Total weight"), f(W, l)], [t(l, "Basit ortalama", "Simple average"), f(pairs.reduce((a, [x]) => a + x, 0) / pairs.length, l)]], note: t(l, "Not ortalaması (AKTS/kredi), portföy getirisi ve stok maliyeti için kullanılır.", "Used for grade averages (credits), portfolio returns and inventory cost.") };
    },
  },
  "statistics-calculator": {
    fields: [list("xs", "Veri", "Data", "4 8 15 16 23 42 8 15 15")],
    compute: (v, l) => {
      const x = nums(v, "xs");
      if (x.length < 2) return { error: t(l, "En az iki sayı yaz.", "Enter at least two numbers.") };
      const st = stats(x);
      return { main: [[t(l, "Ortalama", "Mean"), f(st.mean, l)], [t(l, "Standart sapma (örneklem)", "Std. deviation (sample)"), f(st.sdS, l)]], rows: [[t(l, "Standart sapma (anakütle)", "Std. deviation (population)"), f(st.sdP, l)], [t(l, "Varyans (örneklem / anakütle)", "Variance (sample / population)"), `${f(st.varS, l)} / ${f(st.varP, l)}`], [t(l, "Medyan", "Median"), f(st.median, l)], ["Q1 / Q3", `${f(st.q1, l)} / ${f(st.q3, l)}`], [t(l, "Çeyrekler açıklığı", "IQR"), f(st.q3 - st.q1, l)], [t(l, "Açıklık", "Range"), f(st.range, l)], [t(l, "Mod", "Mode"), st.mode.map((m) => f(m, l)).join(", ") || "—"], [t(l, "Değişim katsayısı", "Coefficient of variation"), `${f((st.sdS / st.mean) * 100, l, 2)}%`], [t(l, "Adet / toplam", "Count / sum"), `${st.N} / ${f(st.sum, l)}`]] };
    },
  },
  "prime-checker": {
    fields: [num("x", "Sayı", "Number", 2027)],
    compute: (v, l) => {
      const x = n(v, "x");
      if (!Number.isSafeInteger(x) || x < 2) return { error: t(l, "2 ile 9.007.199.254.740.991 arasında bir tam sayı yaz.", "Enter an integer from 2 up to 2^53.") };
      const fs = factorize(x);
      const prime = fs.length === 1 && fs[0][1] === 1;
      let next = x + 1; while (!isPrime(next)) next++;
      let prev = x - 1; while (prev >= 2 && !isPrime(prev)) prev--;
      const divCount = fs.reduce((a, [, e]) => a * (e + 1), 1);
      return { main: [[t(l, "Asal mı?", "Prime?"), prime ? t(l, "Evet, asal", "Yes, prime") : t(l, "Hayır", "No")], [t(l, "Asal çarpanlar", "Prime factors"), fs.map(([p, e]) => `${p}${sup(e)}`).join(" × ")]], rows: [[t(l, "Bölen sayısı", "Number of divisors"), String(divCount)], [t(l, "Önceki asal", "Previous prime"), prev >= 2 ? String(prev) : "—"], [t(l, "Sonraki asal", "Next prime"), String(next)]] };
    },
  },
  "gcd-lcm": {
    fields: [list("xs", "Sayılar", "Numbers", "84, 126, 210")],
    compute: (v, l) => {
      const x = nums(v, "xs").map((a) => Math.abs(Math.round(a))).filter(Boolean);
      if (x.length < 2) return { error: t(l, "En az iki pozitif tam sayı yaz.", "Enter at least two positive integers.") };
      const g = x.reduce(gcd), lc = x.reduce((a, b) => (a / gcd(a, b)) * b);
      return { main: [[t(l, "EBOB (OBEB)", "GCD"), String(g)], [t(l, "EKOK", "LCM"), Number.isSafeInteger(lc) ? String(lc) : f(lc, l)]], rows: x.map((a) => [String(a), factorize(a).map(([p, e]) => `${p}${sup(e)}`).join(" × ") || "1"]) };
    },
  },
  "factorial-calculator": {
    fields: [num("x", "n", "n", 20)],
    compute: (v, l) => {
      const x = n(v, "x");
      if (!Number.isInteger(x) || x < 0 || x > 5000) return { error: t(l, "0 ile 5000 arasında bir tam sayı yaz.", "Enter an integer from 0 to 5000.") };
      let r = BigInt(1);
      for (let i = 2; i <= x; i++) r *= BigInt(i);
      const str = r.toString();
      return { main: [[`${x}!`, str.length > 60 ? `${str[0]},${str.slice(1, 8)}…×10^${str.length - 1}` : str]], rows: [[t(l, "Basamak sayısı", "Digits"), String(str.length)], [t(l, "Sondaki sıfırlar", "Trailing zeros"), String(str.length - str.replace(/0+$/, "").length)]], note: str.length > 60 ? str.slice(0, 2000) + (str.length > 2000 ? "…" : "") : undefined };
    },
  },
  "exponent-calculator": {
    fields: [num("b", "Taban", "Base", 2), num("e", "Üs", "Exponent", 10)],
    compute: (v, l) => {
      const b = n(v, "b"), e = n(v, "e"), r = b ** e;
      const big = Number.isInteger(b) && Number.isInteger(e) && e >= 0 && e <= 4000 ? (BigInt(b) ** BigInt(e)).toString() : null;
      return { main: [[`${f(b, l)}^${f(e, l)}`, big && big.length <= 40 ? big : r.toExponential(10).replace("e+", " × 10^").replace("e-", " × 10^-")]], rows: [[t(l, "Kök (1/üs)", "Root (1/exponent)"), f(b ** (1 / e), l, 10)], ...(big && big.length > 40 ? [[t(l, "Basamak sayısı", "Digits"), String(big.length)] as [string, string]] : [])] };
    },
  },
  "logarithm-calculator": {
    fields: [num("x", "Sayı", "Number", 1000), num("b", "Taban", "Base", 10)],
    compute: (v, l) => {
      const x = n(v, "x"), b = n(v, "b");
      if (x <= 0 || b <= 0 || b === 1) return { error: t(l, "Sayı ve taban pozitif olmalı, taban 1 olamaz.", "Number and base must be positive and the base can't be 1.") };
      return { main: [[`log${b === 10 ? "" : `_${f(b, l)}`}(${f(x, l)})`, f(Math.log(x) / Math.log(b), l, 10)]], rows: [["ln", f(Math.log(x), l, 10)], ["log₁₀", f(Math.log10(x), l, 10)], ["log₂", f(Math.log2(x), l, 10)]] };
    },
  },
  "modulo-calculator": {
    fields: [num("a", "Bölünen", "Dividend", 2026), num("b", "Bölen", "Divisor", 7)],
    compute: (v, l) => {
      const a = n(v, "a"), b = n(v, "b");
      if (!b) return { error: t(l, "Bölen 0 olamaz.", "The divisor can't be 0.") };
      return { main: [[`${f(a, l)} mod ${f(b, l)}`, f(((a % b) + Math.abs(b)) % Math.abs(b), l)], [t(l, "Bölüm", "Quotient"), f(Math.floor(a / b), l)]], rows: [[t(l, "JavaScript % (işaretli kalan)", "JavaScript % (truncated)"), f(a % b, l)], [t(l, "Bölme", "Division"), f(a / b, l, 10)]] };
    },
  },
  "quadratic-solver": {
    fields: [num("a", "a", "a", 1), num("b", "b", "b", -3), num("c", "c", "c", -10)],
    compute: (v, l) => {
      const a = n(v, "a"), b = n(v, "b"), c = n(v, "c");
      if (!a) return b ? { main: [["x", f(-c / b, l)]], note: t(l, "a = 0, denklem doğrusal.", "a = 0, so it's linear.") } : { error: t(l, "a ve b ikisi birden 0 olamaz.", "a and b can't both be 0.") };
      const D = b * b - 4 * a * c, vx = -b / (2 * a);
      const roots: [string, string][] = D >= 0 ? [["x₁", f((-b + Math.sqrt(D)) / (2 * a), l)], ["x₂", f((-b - Math.sqrt(D)) / (2 * a), l)]] : [["x₁", `${f(vx, l)} + ${f(Math.sqrt(-D) / (2 * a), l)}i`], ["x₂", `${f(vx, l)} − ${f(Math.sqrt(-D) / (2 * a), l)}i`]];
      return { main: roots, rows: [[t(l, "Diskriminant (Δ)", "Discriminant (Δ)"), f(D, l)], [t(l, "Tepe noktası", "Vertex"), `(${f(vx, l)}, ${f(a * vx * vx + b * vx + c, l)})`], [t(l, "Kök türü", "Roots"), D > 0 ? t(l, "iki gerçek kök", "two real roots") : D === 0 ? t(l, "çakışık kök", "one repeated root") : t(l, "karmaşık kökler", "complex roots")]] };
    },
  },
  "fraction-calculator": {
    fields: [{ key: "a", kind: "text", label: { tr: "1. kesir", en: "Fraction 1" }, default: "3/4", mono: true }, { key: "op", kind: "choice", label: { tr: "İşlem", en: "Operation" }, default: "+", options: ["+", "−", "×", "÷"].map((x) => ({ value: x, label: x })) }, { key: "b", kind: "text", label: { tr: "2. kesir", en: "Fraction 2" }, default: "5/6", mono: true }],
    compute: (v, l) => {
      const p = (x: string): [number, number] => {
        const m = x.trim().match(/^(-?\d+)(?:\s+(\d+))?(?:\/(\d+))?$/);
        if (!m) throw new Error(t(l, "Kesirleri 3/4, 1 1/2 ya da 5 biçiminde yaz.", "Write fractions like 3/4, 1 1/2 or 5."));
        if (m[2] && m[3]) { const w = Number(m[1]); return [w * Number(m[3]) + Math.sign(w || 1) * Number(m[2]), Number(m[3])]; }
        return [Number(m[1]), Number(m[3] ?? 1)];
      };
      const [an, ad] = p(s(v, "a")), [bn, bd] = p(s(v, "b"));
      if (!ad || !bd) return { error: t(l, "Payda 0 olamaz.", "Denominator can't be 0.") };
      let [rn, rd] = { "+": [an * bd + bn * ad, ad * bd], "−": [an * bd - bn * ad, ad * bd], "×": [an * bn, ad * bd], "÷": [an * bd, ad * bn] }[s(v, "op") as "+"];
      if (!rd) return { error: t(l, "Sıfıra bölünemez.", "Division by zero.") };
      const g = gcd(rn, rd) || 1; rn /= g; rd /= g; if (rd < 0) { rn = -rn; rd = -rd; }
      const whole = Math.trunc(rn / rd), rem = Math.abs(rn % rd);
      return { main: [[t(l, "Sonuç", "Result"), rd === 1 ? String(rn) : `${rn}/${rd}`], [t(l, "Ondalık", "Decimal"), f(rn / rd, l, 8)]], rows: [[t(l, "Tam sayılı kesir", "Mixed number"), rem && whole ? `${whole} ${rem}/${rd}` : rd === 1 ? String(rn) : `${rn}/${rd}`]] };
    },
  },
  "proportion-calculator": {
    fields: [num("a", "A", "A", 3), num("b", "B", "B", 4), num("c", "C", "C", 15)],
    compute: (v, l) => ({ main: [["X", f((n(v, "b") * n(v, "c")) / n(v, "a"), l)]], note: t(l, `Doğru orantı: ${f(n(v, "a"), l)} / ${f(n(v, "b"), l)} = ${f(n(v, "c"), l)} / X  ·  ters orantı ile X = ${f((n(v, "a") * n(v, "b")) / n(v, "c"), l)}`, `Direct proportion: ${f(n(v, "a"), l)} / ${f(n(v, "b"), l)} = ${f(n(v, "c"), l)} / X  ·  inverse proportion gives X = ${f((n(v, "a") * n(v, "b")) / n(v, "c"), l)}`) }),
  },
  "ratio-calculator": {
    fields: [num("a", "A", "A", 1920), num("b", "B", "B", 1080), num("na", "Yeni A (isteğe bağlı)", "New A (optional)", 1280)],
    compute: (v, l) => {
      const a = n(v, "a"), b = n(v, "b");
      const g = Number.isInteger(a) && Number.isInteger(b) ? gcd(a, b) : 1;
      return { main: [[t(l, "Sadeleşmiş oran", "Simplified ratio"), `${f(a / g, l)} : ${f(b / g, l)}`], [t(l, "Yeni B", "New B"), Number.isFinite(n(v, "na")) ? f((n(v, "na") * b) / a, l) : "—"]], rows: [[t(l, "Ondalık oran", "Decimal ratio"), `${f(a / b, l, 4)} : 1`], [t(l, "Yüzde", "Percent"), `${f((a / (a + b)) * 100, l, 2)}% : ${f((b / (a + b)) * 100, l, 2)}%`]] };
    },
  },
  "roman-numerals": {
    fields: [{ key: "x", kind: "text", label: { tr: "Sayı ya da Roma rakamı", en: "Number or Roman numeral" }, default: "2026", mono: true }],
    compute: (v, l) => {
      const x = s(v, "x").trim();
      try {
        if (/^\d+$/.test(x)) return { main: [[t(l, "Roma rakamı", "Roman numeral"), toRoman(Number(x))]] };
        return { main: [[t(l, "Sayı", "Number"), String(fromRoman(x))]] };
      } catch {
        return { error: t(l, "1 ile 3999 arasında bir sayı ya da geçerli bir Roma rakamı (MMXXVI) yaz.", "Enter a number from 1 to 3999 or a valid Roman numeral (MMXXVI).") };
      }
    },
  },
  "number-to-words": {
    fields: [{ key: "x", kind: "text", label: { tr: "Sayı", en: "Number" }, default: "1.234.567,89", mono: true }, { key: "lang", kind: "choice", label: { tr: "Dil", en: "Language" }, default: "auto", options: [{ value: "auto", label: { tr: "Sayfa dili", en: "Page language" } }, { value: "tr", label: "Türkçe" }, { value: "en", label: "English" }] }],
    compute: (v, l) => {
      const lang = s(v, "lang") === "auto" ? l : (s(v, "lang") as Locale);
      try { const w = numberToWords(s(v, "x"), lang); return { main: [[t(l, "Yazıyla", "In words"), w]], rows: [[t(l, "Büyük harfle", "Uppercase"), w.toLocaleUpperCase(lang)]] }; } catch { return { error: t(l, "Geçerli bir sayı yaz (en fazla 18 basamak).", "Enter a valid number (up to 18 digits).") }; }
    },
  },
  "amount-in-words": {
    fields: [{ key: "x", kind: "text", label: { tr: "Tutar", en: "Amount" }, default: "12.450,75", mono: true }, { key: "cur", kind: "choice", label: { tr: "Para birimi", en: "Currency" }, default: "TRY", options: Object.keys(CURRENCIES).map((c) => ({ value: c, label: c })) }, { key: "joined", kind: "toggle", label: { tr: "Fatura biçimi (Yalnız …, bitişik)", en: "Turkish invoice style (Yalnız …, joined)" }, default: true }],
    compute: (v, l) => {
      try {
        const w = amountInWords(s(v, "x"), s(v, "cur") as "TRY", l, !!v.joined);
        return { main: [[t(l, "Yazıyla", "In words"), w]] };
      } catch { return { error: t(l, "Geçerli bir tutar yaz (örnek 12.450,75).", "Enter a valid amount (e.g. 12,450.75).") }; }
    },
  },
} satisfies Record<string, Calc>;

const COMMON = new Set(["123456", "123456789", "12345678", "password", "qwerty", "111111", "123123", "1234567890", "12345", "abc123", "password1", "iloveyou", "000000", "qwerty123", "admin", "welcome", "monkey", "dragon", "letmein", "football", "sifre", "şifre", "parola", "galatasaray", "fenerbahce", "besiktas", "trabzonspor", "asdasd", "qweasd", "1q2w3e4r", "q1w2e3r4", "türkiye", "turkiye", "istanbul", "ankara", "aaaaaa", "sunshine", "princess", "master", "superman"]);
const ROWS = ["qwertyuıopğü", "asdfghjklşi", "zxcvbnmöç", "qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890"];

export interface Strength { score: 0 | 1 | 2 | 3 | 4; bits: number; issues: string[]; pool: number }

/** Rough entropy estimate with penalties for common words, repeats and keyboard/number runs. Issue ids are translated by the UI. */
export function analyse(pw: string): Strength {
  const issues: string[] = [];
  if (!pw) return { score: 0, bits: 0, issues: [], pool: 0 };
  const chars = [...pw];
  let pool = 0;
  if (/[a-zçğıöşü]/.test(pw)) pool += 32;
  if (/[A-ZÇĞİÖŞÜ]/.test(pw)) pool += 32;
  if (/\d/.test(pw)) pool += 10;
  if (/[^\p{L}\d]/u.test(pw)) pool += 33;
  let bits = chars.length * Math.log2(Math.max(pool, 2));
  const lower = pw.toLocaleLowerCase("tr");
  const stripped = lower.replace(/[\d!@#$%^&*.?_-]+$/, "").replace(/^[\d]+/, "");
  if (COMMON.has(lower) || COMMON.has(stripped)) { issues.push("common"); bits = Math.min(bits, 10); }
  if (/(.)\1{2,}/u.test(pw)) { issues.push("repeat"); bits *= 0.75; }
  for (const row of ROWS) {
    for (let i = 0; i + 4 <= row.length; i++) {
      const run = row.slice(i, i + 4);
      if (lower.includes(run) || lower.includes([...run].reverse().join(""))) { issues.push("sequence"); bits *= 0.7; i = row.length; }
    }
    if (issues.includes("sequence")) break;
  }
  if (/(19|20)\d{2}/.test(pw)) { issues.push("year"); bits -= 8; }
  if (chars.length < 8) issues.push("short");
  if (pool <= 32) issues.push("variety");
  bits = Math.max(0, bits);
  const score = (bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4) as Strength["score"];
  return { score, bits, issues, pool };
}

/** Time to exhaust half the space at a given guesses-per-second rate. */
export function crackSeconds(bits: number, rate: number): number {
  return 2 ** bits / 2 / rate;
}

export function humanTime(s: number, tr: boolean): string {
  const u: [number, string, string][] = [[31536000 * 1e6, "milyon yıl", "million years"], [31536000 * 1000, "bin yıl", "thousand years"], [31536000, "yıl", "years"], [86400, "gün", "days"], [3600, "saat", "hours"], [60, "dakika", "minutes"], [1, "saniye", "seconds"]];
  if (s < 1) return tr ? "anında" : "instantly";
  if (s > 31536000 * 1e12) return tr ? "evrenin yaşından uzun" : "longer than the age of the universe";
  const [d, a, b] = u.find(([x]) => s >= x)!;
  return `${Math.round(s / d).toLocaleString(tr ? "tr-TR" : "en-US")} ${tr ? a : b}`;
}

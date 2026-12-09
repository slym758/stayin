export interface PasswordOptions {
  length: number;
  lower: boolean;
  upper: boolean;
  digits: boolean;
  symbols: boolean;
  /** Drop look-alikes such as 0/O and 1/l/I. */
  unambiguous: boolean;
}

const SETS = { lower: "abcdefghijklmnopqrstuvwxyz", upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", digits: "0123456789", symbols: "!@#$%^&*()-_=+[]{};:,.?/" } as const;
const AMBIGUOUS = /[0O1lI|`'"]/g;

/** Unbiased random integer in [0, max) from the crypto RNG. */
function randomInt(max: number): number {
  const limit = Math.floor(0x1_0000_0000 / max) * max;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf);
  while (buf[0] >= limit);
  return buf[0] % max;
}

export function generatePassword(o: PasswordOptions): string {
  const pools = (Object.keys(SETS) as (keyof typeof SETS)[])
    .filter((k) => o[k])
    .map((k) => (o.unambiguous ? SETS[k].replace(AMBIGUOUS, "") : SETS[k]));
  if (!pools.length) return "";
  const all = pools.join("");
  // One from each chosen set, the rest from all, then shuffle.
  const chars = pools.map((p) => p[randomInt(p.length)]);
  while (chars.length < o.length) chars.push(all[randomInt(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, o.length).join("");
}

/** Entropy in bits for a password drawn uniformly from the chosen pools. */
export function entropyBits(o: PasswordOptions): number {
  const size = (Object.keys(SETS) as (keyof typeof SETS)[]).filter((k) => o[k]).reduce((n, k) => n + (o.unambiguous ? SETS[k].replace(AMBIGUOUS, "") : SETS[k]).length, 0);
  return size ? Math.round(o.length * Math.log2(size)) : 0;
}

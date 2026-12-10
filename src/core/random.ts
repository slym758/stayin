/** Unbiased cryptographic randomness (crypto.getRandomValues + rejection sampling). */

const buf = new Uint32Array(1);
function u32(): number {
  crypto.getRandomValues(buf);
  return buf[0];
}

/** Uniform integer in [0, n), n ≤ 2^32. */
export function below(n: number): number {
  if (n <= 1) return 0;
  const limit = Math.floor(0x100000000 / n) * n;
  let x = u32();
  while (x >= limit) x = u32();
  return x % n;
}

/** Uniform integer in [min, max] (inclusive); supports ranges wider than 2^32 up to 2^53. */
export function intBetween(min: number, max: number): number {
  if (max < min) [min, max] = [max, min];
  const span = max - min + 1;
  if (span <= 0x100000000) return min + below(span);
  // two draws for 53-bit range
  for (;;) {
    const x = (below(0x200000) * 0x100000000 + u32()) ; // 21 + 32 bits
    const limit = Math.floor(2 ** 53 / span) * span;
    if (x < limit) return min + (x % span);
  }
}

/** Uniform float in [0, 1) with 53 bits. */
export function unit(): number {
  return (below(0x200000) * 0x100000000 + u32()) / 2 ** 53;
}

export const pick = <T,>(a: readonly T[]): T => a[below(a.length)];

/** Fisher–Yates shuffle (copy). */
export function shuffle<T>(a: readonly T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = below(i + 1);
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** k distinct items. */
export const sample = <T,>(a: readonly T[], k: number): T[] => shuffle(a).slice(0, Math.max(0, k));

export function randomString(len: number, alphabet: string): string {
  const chars = Array.from(alphabet);
  let s = "";
  for (let i = 0; i < len; i++) s += chars[below(chars.length)];
  return s;
}

export function randomBytes(n: number): Uint8Array {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return b;
}

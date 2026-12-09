export const ALGORITHMS = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
export type Algorithm = (typeof ALGORITHMS)[number];

export async function digestHex(data: BufferSource, algorithm: Algorithm): Promise<string> {
  const buf = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function hashAll(data: BufferSource): Promise<Record<Algorithm, string>> {
  const values = await Promise.all(ALGORITHMS.map((a) => digestHex(data, a)));
  return Object.fromEntries(ALGORITHMS.map((a, i) => [a, values[i]])) as Record<Algorithm, string>;
}

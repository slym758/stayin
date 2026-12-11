export const ALGS = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
export type Alg = (typeof ALGS)[number];

export async function hmac(key: string, msg: string, alg: Alg): Promise<ArrayBuffer> {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: alg }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", k, enc.encode(msg));
}

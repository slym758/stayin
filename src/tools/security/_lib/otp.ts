/** HOTP/TOTP (RFC 4226 / 6238) and HMAC-signed JWTs, all with WebCrypto. */

export type Algo = "SHA-1" | "SHA-256" | "SHA-512";

async function hmac(algo: Algo, key: Uint8Array, data: Uint8Array): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey("raw", key as BufferSource, { name: "HMAC", hash: algo }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data as BufferSource));
}

export async function hotp(secret: Uint8Array, counter: number, digits = 6, algo: Algo = "SHA-1"): Promise<string> {
  const msg = new Uint8Array(8);
  let c = counter;
  for (let i = 7; i >= 0; i--) { msg[i] = c & 0xff; c = Math.floor(c / 256); }
  const h = await hmac(algo, secret, msg);
  const o = h[h.length - 1] & 0xf;
  const bin = ((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  return String(bin % 10 ** digits).padStart(digits, "0");
}

export const totp = (secret: Uint8Array, timeMs: number, period = 30, digits = 6, algo: Algo = "SHA-1") => hotp(secret, Math.floor(timeMs / 1000 / period), digits, algo);

export function otpauthUri(o: { secret: string; label: string; issuer: string; digits: number; period: number; algo: Algo }): string {
  const label = encodeURIComponent(o.issuer ? `${o.issuer}:${o.label}` : o.label);
  const p = new URLSearchParams({ secret: o.secret, ...(o.issuer ? { issuer: o.issuer } : {}), algorithm: o.algo.replace("-", ""), digits: String(o.digits), period: String(o.period) });
  return `otpauth://totp/${label}?${p}`;
}

/* ---------- JWT ---------- */

const enc = new TextEncoder();
export const b64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const b64urlText = (s: string) => b64url(enc.encode(s));

export async function signJwt(header: object, payload: object, secret: string, alg: "HS256" | "HS384" | "HS512"): Promise<string> {
  const h = b64urlText(JSON.stringify({ ...header, alg, typ: "JWT" }));
  const p = b64urlText(JSON.stringify(payload));
  const algo = ({ HS256: "SHA-256", HS384: "SHA-384", HS512: "SHA-512" } as const)[alg];
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: algo }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(`${h}.${p}`)));
  return `${h}.${p}.${b64url(sig)}`;
}

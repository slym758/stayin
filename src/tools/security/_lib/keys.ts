/** Key pair generation with Web Crypto, exported as PEM, JWK and OpenSSH public keys. */

import { toB64 } from "./aes";

export type Algo = "rsa-2048" | "rsa-3072" | "rsa-4096" | "ecdsa-p256" | "ecdsa-p384" | "ed25519";
export type Use = "sign" | "encrypt";

const pem = (label: string, der: ArrayBuffer) => `-----BEGIN ${label}-----\n${toB64(new Uint8Array(der)).replace(/.{64}/g, "$&\n").replace(/\n$/, "")}\n-----END ${label}-----\n`;

function params(a: Algo, use: Use): { alg: RsaHashedKeyGenParams | EcKeyGenParams | { name: "Ed25519" }; usages: KeyUsage[] } {
  if (a.startsWith("rsa")) {
    const bits = Number(a.slice(4));
    return use === "encrypt"
      ? { alg: { name: "RSA-OAEP", modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, usages: ["encrypt", "decrypt"] }
      : { alg: { name: "RSASSA-PKCS1-v1_5", modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, usages: ["sign", "verify"] };
  }
  if (a === "ed25519") return { alg: { name: "Ed25519" }, usages: ["sign", "verify"] };
  return { alg: { name: "ECDSA", namedCurve: a === "ecdsa-p256" ? "P-256" : "P-384" }, usages: ["sign", "verify"] };
}

/** SSH wire format helpers (RFC 4253). */
const u32 = (n: number) => new Uint8Array([n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
const str = (b: Uint8Array) => concat(u32(b.length), b);
const txt = (s: string) => str(new TextEncoder().encode(s));
function concat(...parts: Uint8Array[]): Uint8Array { const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0)); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out; }
const b64urlBytes = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
/** SSH mpint: big-endian, leading 0x00 if the top bit is set. */
const mpint = (b: Uint8Array) => { let i = 0; while (i < b.length - 1 && b[i] === 0) i++; const v = b.slice(i); return str(v[0] & 0x80 ? concat(new Uint8Array([0]), v) : v); };

export function sshPublicKey(jwk: JsonWebKey, comment: string): string | null {
  let type: string, blob: Uint8Array;
  if (jwk.kty === "RSA") { type = "ssh-rsa"; blob = concat(txt(type), mpint(b64urlBytes(jwk.e!)), mpint(b64urlBytes(jwk.n!))); }
  else if (jwk.kty === "OKP" && jwk.crv === "Ed25519") { type = "ssh-ed25519"; blob = concat(txt(type), str(b64urlBytes(jwk.x!))); }
  else if (jwk.kty === "EC") {
    const curve = jwk.crv === "P-256" ? "nistp256" : jwk.crv === "P-384" ? "nistp384" : null;
    if (!curve) return null;
    type = `ecdsa-sha2-${curve}`;
    blob = concat(txt(type), txt(curve), str(concat(new Uint8Array([4]), b64urlBytes(jwk.x!), b64urlBytes(jwk.y!))));
  } else return null;
  return `${type} ${toB64(blob)}${comment ? ` ${comment}` : ""}`;
}

export async function fingerprint(sshPub: string): Promise<string> {
  const raw = Uint8Array.from(atob(sshPub.split(" ")[1]), (c) => c.charCodeAt(0));
  return "SHA256:" + toB64(new Uint8Array(await crypto.subtle.digest("SHA-256", raw))).replace(/=+$/, "");
}

export interface KeyPair { publicPem: string; privatePem: string; publicJwk: JsonWebKey; privateJwk: JsonWebKey; ssh: string | null; fingerprint: string | null }

export async function generateKeyPair(a: Algo, use: Use, comment = ""): Promise<KeyPair> {
  const { alg, usages } = params(a, use);
  const kp = (await crypto.subtle.generateKey(alg, true, usages)) as CryptoKeyPair;
  const [spki, pkcs8, publicJwk, privateJwk] = await Promise.all([
    crypto.subtle.exportKey("spki", kp.publicKey), crypto.subtle.exportKey("pkcs8", kp.privateKey),
    crypto.subtle.exportKey("jwk", kp.publicKey), crypto.subtle.exportKey("jwk", kp.privateKey),
  ]);
  const ssh = use === "sign" ? sshPublicKey(publicJwk, comment) : null;
  return { publicPem: pem("PUBLIC KEY", spki), privatePem: pem("PRIVATE KEY", pkcs8), publicJwk, privateJwk, ssh, fingerprint: ssh ? await fingerprint(ssh) : null };
}

export async function ed25519Supported(): Promise<boolean> {
  try { await crypto.subtle.generateKey({ name: "Ed25519" }, false, ["sign", "verify"]); return true; } catch { return false; }
}

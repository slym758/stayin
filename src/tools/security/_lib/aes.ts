/**
 * Password-based encryption: PBKDF2-SHA256 → AES-256-GCM.
 * Container: "STY1" | iterations (u32 BE) | salt (16) | iv (12) | ciphertext+tag
 * GCM authenticates the data, so a wrong password or any tampering fails to decrypt.
 */

const MAGIC = [0x53, 0x54, 0x59, 0x31]; // "STY1"
export const ITERATIONS = 600_000;
const HEADER = 4 + 4 + 16 + 12;

async function key(password: string, salt: Uint8Array, iterations: number): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt as BufferSource, iterations, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

export async function encryptBytes(data: Uint8Array, password: string, iterations = ITERATIONS): Promise<Uint8Array> {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(password, salt, iterations), data as BufferSource));
  const out = new Uint8Array(HEADER + ct.length);
  out.set(MAGIC, 0);
  new DataView(out.buffer).setUint32(4, iterations);
  out.set(salt, 8); out.set(iv, 24); out.set(ct, HEADER);
  return out;
}

export class BadFormat extends Error {}
export class WrongPassword extends Error {}

export const isEncrypted = (b: Uint8Array) => b.length > HEADER && MAGIC.every((m, i) => b[i] === m);

export async function decryptBytes(blob: Uint8Array, password: string): Promise<Uint8Array> {
  if (!isEncrypted(blob)) throw new BadFormat();
  const iterations = new DataView(blob.buffer, blob.byteOffset).getUint32(4);
  if (iterations < 1000 || iterations > 10_000_000) throw new BadFormat();
  try {
    const k = await key(password, blob.slice(8, 24), iterations);
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: blob.slice(24, 36) }, k, blob.slice(HEADER)));
  } catch { throw new WrongPassword(); }
}

export const toB64 = (b: Uint8Array) => { let s = ""; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s); };
export const fromB64 = (s: string) => Uint8Array.from(atob(s.replace(/\s/g, "")), (c) => c.charCodeAt(0));

export async function encryptText(text: string, password: string, iterations = ITERATIONS): Promise<string> {
  return toB64(await encryptBytes(new TextEncoder().encode(text), password, iterations));
}
export async function decryptText(b64: string, password: string): Promise<string> {
  let raw: Uint8Array;
  try { raw = fromB64(b64.trim()); } catch { throw new BadFormat(); }
  return new TextDecoder().decode(await decryptBytes(raw, password));
}

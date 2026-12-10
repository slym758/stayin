import { describe, expect, it } from "vitest";
import { BadFormat, decryptBytes, decryptText, encryptBytes, encryptText, isEncrypted, WrongPassword } from "./aes";
import { generateKeyPair, sshPublicKey } from "./keys";
import { findPII, luhn, redact, validIban, validTckn } from "./redact";

describe("aes", () => {
  it("round-trips text and bytes, rejects wrong passwords", async () => {
    const c = await encryptText("Gizli not: ğüşiöç 🔒", "parola", 1000);
    expect(await decryptText(c, "parola")).toBe("Gizli not: ğüşiöç 🔒");
    await expect(decryptText(c, "yanlış")).rejects.toBeInstanceOf(WrongPassword);
    await expect(decryptText("bm90IGVuY3J5cHRlZA==", "x")).rejects.toBeInstanceOf(BadFormat);
    const b = await encryptBytes(new Uint8Array([1, 2, 3]), "p", 1000);
    expect(isEncrypted(b)).toBe(true);
    expect([...(await decryptBytes(b, "p"))]).toEqual([1, 2, 3]);
    const tampered = b.slice(); tampered[tampered.length - 1] ^= 1;
    await expect(decryptBytes(tampered, "p")).rejects.toBeInstanceOf(WrongPassword);
  });
});

describe("keys", () => {
  it("builds OpenSSH public keys", async () => {
    const kp = await generateKeyPair("ecdsa-p256", "sign", "ayse@laptop");
    expect(kp.ssh).toMatch(/^ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTY\S+ ayse@laptop$/);
    expect(kp.privatePem).toMatch(/^-----BEGIN PRIVATE KEY-----\n/);
    expect(kp.fingerprint).toMatch(/^SHA256:[A-Za-z0-9+/]{43}$/);
    // RFC 8032 test vector public key → known OpenSSH encoding prefix
    const ed = sshPublicKey({ kty: "OKP", crv: "Ed25519", x: "11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo" }, "");
    expect(ed).toBe("ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINdamAGCsQq31Uv+08lkBzoO4XLz2qYjJa8CGmj3B1Ea");
    const rsa = sshPublicKey({ kty: "RSA", e: "AQAB", n: "wQ" }, "");
    expect(rsa).toBe("ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAAAAgDB");
  });
});

describe("redact", () => {
  it("validates Turkish IDs, cards and IBANs", () => {
    expect(validTckn("10000000146")).toBe(true);
    expect(validTckn("12345678901")).toBe(false);
    expect(luhn("4111 1111 1111 1111")).toBe(true);
    expect(luhn("4111 1111 1111 1112")).toBe(false);
    expect(validIban("TR33 0006 1005 1978 6457 8413 26")).toBe(true);
    expect(validIban("TR33 0006 1005 1978 6457 8413 27")).toBe(false);
  });
  it("finds and masks", () => {
    const t = "Ayşe (ayse@ornek.com, 0532 111 22 33) TCKN 10000000146, IBAN TR33 0006 1005 1978 6457 8413 26, kart 4111-1111-1111-1111, sipariş 12345678901.";
    const hits = findPII(t, ["email", "phone", "tckn", "iban", "card"]);
    expect(hits.map((h) => h.kind)).toEqual(["email", "phone", "tckn", "iban", "card"]);
    expect(redact(t, hits, "label", "tr")).toContain("[E-POSTA], [TELEFON]) TCKN [TCKN], IBAN [IBAN], kart [KART], sipariş 12345678901.");
    expect(redact("x 4111-1111-1111-1111", findPII("x 4111-1111-1111-1111", ["card"]), "partial", "en")).toBe("x ****-****-****-1111");
    expect(redact("a@b.co", findPII("a@b.co", ["email"]), "partial", "en")).toBe("a**@b.co");
  });
});

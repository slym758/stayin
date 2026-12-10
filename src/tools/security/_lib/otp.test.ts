import { describe, expect, it } from "vitest";
import { hotp, signJwt, totp } from "./otp";

const key = new TextEncoder().encode("12345678901234567890");
describe("otp", () => {
  it("matches RFC 4226 HOTP vectors", async () => {
    expect(await Promise.all([0, 1, 9].map((c) => hotp(key, c)))).toEqual(["755224", "287082", "520489"]);
  });
  it("matches RFC 6238 TOTP vectors (SHA-1, 8 digits)", async () => {
    expect(await totp(key, 59_000, 30, 8)).toBe("94287082");
    expect(await totp(key, 1111111109_000, 30, 8)).toBe("07081804");
  });
});
describe("jwt", () => {
  it("signs HS256 like jwt.io's example", async () => {
    const t = await signJwt({}, { sub: "1234567890", name: "John Doe", iat: 1516239022 }, "your-256-bit-secret", "HS256");
    expect(t.split(".")[2]).toBe("SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c");
  });
});

import { describe, expect, it } from "vitest";
import { hmac } from "./hmac";

describe("hmac", () => {
  it("matches RFC 4231 test case 2", async () => {
    const sig = await hmac("Jefe", "what do ya want for nothing?", "SHA-256");
    expect([...new Uint8Array(sig)].map((x) => x.toString(16).padStart(2, "0")).join("")).toBe("5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843");
  });
});

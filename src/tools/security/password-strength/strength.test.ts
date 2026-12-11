import { describe, expect, it } from "vitest";
import { analyse, crackSeconds, humanTime } from "./strength";

describe("password strength", () => {
  it("flags weak passwords", () => {
    expect(analyse("123456").score).toBe(0);
    expect(analyse("Galatasaray1905").issues).toContain("common");
    expect(analyse("qwerty99xx").issues).toContain("sequence");
  });
  it("rates long random ones high", () => {
    expect(analyse("t7#Kq!v9Lw@2zR$x").score).toBe(4);
    expect(analyse("correct horse battery staple").score).toBeGreaterThanOrEqual(3);
  });
  it("formats times", () => {
    expect(humanTime(crackSeconds(10, 1e10), true)).toBe("anında");
    expect(humanTime(7200, false)).toBe("2 hours");
  });
});

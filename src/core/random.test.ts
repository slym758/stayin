import { describe, expect, it } from "vitest";
import { below, intBetween, randomString, sample, shuffle, unit } from "./random";

describe("random", () => {
  it("stays in range and covers it", () => {
    const seen = new Set<number>();
    for (let i = 0; i < 2000; i++) {
      const x = intBetween(-3, 3);
      expect(x).toBeGreaterThanOrEqual(-3);
      expect(x).toBeLessThanOrEqual(3);
      seen.add(x);
    }
    expect(seen.size).toBe(7);
    expect(intBetween(5, 5)).toBe(5);
    expect(below(1)).toBe(0);
    const big = intBetween(0, 2 ** 40);
    expect(big).toBeLessThanOrEqual(2 ** 40);
    const u = unit();
    expect(u >= 0 && u < 1).toBe(true);
  });
  it("shuffles and samples without loss", () => {
    const a = [1, 2, 3, 4, 5, 6];
    expect(shuffle(a).sort()).toEqual(a);
    const s = sample(a, 3);
    expect(new Set(s).size).toBe(3);
    expect(randomString(12, "ab")).toMatch(/^[ab]{12}$/);
  });
});

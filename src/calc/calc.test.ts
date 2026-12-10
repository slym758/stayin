import { describe, expect, it } from "vitest";
import { CALCS as FIN, payment } from "./finance";
import { CALCS as BIZ } from "./business";
import { CALCS as DAY } from "./everyday";
import { defaults, type Calc } from "./types";

const ALL: Record<string, Calc> = { ...FIN, ...BIZ, ...DAY };

describe("every calculator", () => {
  for (const [id, c] of Object.entries(ALL)) {
    it(`${id} computes its defaults in both languages`, () => {
      for (const l of ["tr", "en"] as const) {
        const r = c.compute(defaults(c), l);
        expect(r.error).toBeUndefined();
        expect(r.main?.length).toBeGreaterThan(0);
        for (const [, v] of [...(r.main ?? []), ...(r.rows ?? [])]) expect(v).not.toMatch(/NaN|Infinity|undefined/);
      }
    });
  }
});
describe("known values", () => {
  it("loan payment", () => {
    expect(payment(100000, 12, 12)).toBeCloseTo(8884.88, 2);
    expect(payment(1200, 0, 12)).toBe(100);
  });
  it("percentages", () => {
    const v = { ...defaults(DAY["percentage-calculator"]), mode: "is", a: 50, b: 200 };
    expect(DAY["percentage-calculator"].compute(v, "en").main![0][1]).toBe("25%");
    expect(DAY["percentage-calculator"].compute(v, "tr").main![0][1]).toBe("%25");
    expect(DAY["discount-calculator"].compute({ price: 100, d1: 30, d2: 10 }, "en").main![0][1]).toBe("63.00 $");
    expect(BIZ["break-even-calculator"].compute({ fixed: 1000, price: 30, var: 20 }, "en").main![0][1]).toBe("100");
  });
});

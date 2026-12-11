import { describe, expect, it } from "vitest";
import { CALCS as FIN, payment } from "./finance";
import { CALCS as BIZ } from "./business";
import { parseAnyDate, relative } from "./dates";
import { CALCS as DAY } from "./everyday";
import { CALCS as MATH } from "./math";
import { CALCS as DATES, isoWeek, utc, ymd, workingDays } from "./dates";
import { CALCS as HEALTH } from "./health";
import { CALCS as SCREEN } from "./screen";
import { defaults, type Calc } from "./types";

const ALL: Record<string, Calc> = { ...FIN, ...BIZ, ...DAY, ...MATH, ...DATES, ...HEALTH, ...SCREEN };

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

describe("dates and math", () => {
  it("calendar maths", () => {
    expect(ymd(utc("2024-01-31"), utc("2024-03-01"))).toEqual({ y: 0, m: 1, d: 1 });
    expect(isoWeek(utc("2026-01-01"))).toEqual({ week: 1, year: 2026 });
    expect(isoWeek(utc("2027-01-01"))).toEqual({ week: 53, year: 2026 });
    expect(workingDays(utc("2026-04-20"), utc("2026-04-26"), true, new Set(["04-23"])).count).toBe(4);
    expect(DATES["add-days"].compute({ a: "2026-01-31", n: 1, unit: "m" }, "en").main![1][1]).toBe("2026-02-28");
  });
  it("math", () => {
    expect(MATH["gcd-lcm"].compute({ xs: "84, 126, 210" }, "en").main!.map((x) => x[1])).toEqual(["42", "1260"]);
    expect(MATH["fraction-calculator"].compute({ a: "3/4", op: "+", b: "5/6" }, "en").main![0][1]).toBe("19/12");
    expect(MATH["quadratic-solver"].compute({ a: 1, b: -3, c: -10 }, "en").main!.map((x) => x[1])).toEqual(["5", "-2"]);
    expect(MATH["prime-checker"].compute({ x: 2027 }, "en").main![0][1]).toBe("Yes, prime");
  });
});

describe("date parsing helpers", () => {
  it("parses common formats", () => {
    expect(parseAnyDate("1796900000")).toBe(1796900000000);
    expect(new Date(parseAnyDate("11.12.2026 14:30")!).getHours()).toBe(14);
    expect(new Date(parseAnyDate("2026-12-11T00:00:00Z")!).toISOString()).toBe("2026-12-11T00:00:00.000Z");
    expect(parseAnyDate("yarın")).toBeNull();
  });
  it("formats relative time and ISO weeks", () => {
    expect(relative(0, 3 * 864e5, "en")).toBe("3 days ago");
    expect(relative(7200e3, 0, "tr")).toBe("2 saat sonra");
  });
});

describe("new business calcs", () => {
  const v = (id: keyof typeof BIZ, over: Record<string, number | string>) => ({ ...Object.fromEntries(BIZ[id].fields.map((f) => [f.key, f.default])), ...over });
  it("NPV and IRR", () => {
    const r = BIZ["npv-calculator"].compute(v("npv-calculator", { inv: 1000, rate: 10, flows: "1100" }), "en") as { main: [string, string][] };
    expect(r.main[0][1]).toMatch(/^0\.00/);
    expect(r.main[1][1]).toBe("10%");
  });
  it("LTV and depreciation", () => {
    const r = BIZ["ltv-calculator"].compute(v("ltv-calculator", { arpu: 100, margin: 50, churn: 5, cac: 500 }), "en") as { main: [string, string][] };
    expect(r.main[0][1]).toContain("1,000.00");
    const d = BIZ["depreciation-calculator"].compute(v("depreciation-calculator", { cost: 1000, salvage: 0, years: 4, method: "declining" }), "en") as { rows: [string, string][] };
    expect(d.rows.at(-1)![1]).toContain("book 0.00");
  });
});

describe("health additions", async () => {
  const { CALCS: H } = await import("./health");
  const run = (id: keyof typeof H, over: Record<string, number | string | boolean>) => H[id].compute({ ...Object.fromEntries(H[id].fields.map((f) => [f.key, f.default])), ...over }, "en") as { main: [string, string][]; rows: [string, string][] };
  it("computes", () => {
    expect(run("sleep-calculator", { mode: "bed", time: "07:00", fall: 15 }).main[0][1]).toBe("21:45");
    expect(run("water-intake", { kg: 60, min: 0, hot: false }).main[0][1]).toBe("2 L");
    expect(parseFloat(run("body-fat", { sex: "m", cm: 178, neck: 38, waist: 85, kg: 75 }).main[0][1])).toBeCloseTo(16.4, 0);
  });
});

describe("school and time", async () => {
  const { CALCS: E } = await import("./everyday");
  const run = (id: keyof typeof E, over: Record<string, number | string>) => E[id].compute({ ...Object.fromEntries(E[id].fields.map((f) => [f.key, f.default])), ...over }, "en") as { main: [string, string][] };
  it("computes", () => {
    expect(run("final-grade-calculator", { cur: 40, w: 60, goal: 50 }).main[0][1]).toBe("56.7");
    expect(run("time-to-decimal", { x: "7:45" }).main[0][1]).toBe("7.75");
    expect(run("time-to-decimal", { x: "2h 30m" }).main[1][1]).toBe("2:30");
  });
});

describe("home calcs", async () => {
  const { CALCS: E } = await import("./everyday");
  const run = (id: keyof typeof E, over: Record<string, number | string | boolean>) => E[id].compute({ ...Object.fromEntries(E[id].fields.map((f) => [f.key, f.default])), ...over }, "en") as { main: [string, string][] };
  it("computes", () => {
    expect(run("paint-calculator", { len: 4, wid: 4, h: 2.5, doors: 0, wins: 0, coats: 1, cov: 10, ceil: false }).main[0][1]).toBe("4 L");
    expect(run("tile-calculator", { area: 1, tw: 50, th: 50, gap: 0, waste: 0, box: 4 }).main[0][1]).toBe("4");
  });
});

describe("Turkish tax helpers", () => {
  const v = (id: keyof typeof BIZ, over: Record<string, number | string>) => ({ ...Object.fromEntries(BIZ[id].fields.map((f) => [f.key, f.default])), ...over });
  it("withholding", () => {
    const w = BIZ["vat-withholding"].compute(v("vat-withholding", { base: 1000, vat: 20, ratio: "5" }), "en") as { main: [string, string][] };
    expect(w.main[0][1]).toBe("1,100.00 $");
    const s = BIZ["withholding-tax"].compute(v("withholding-tax", { dir: "net", x: 800, rate: 20 }), "en") as { main: [string, string][] };
    expect(s.main[0][1]).toBe("1,000.00 $");
  });
});

describe("transfer calcs", async () => {
  const { CALCS: SC } = await import("./screen");
  const run = (id: keyof typeof SC, over: Record<string, number | string>) => SC[id].compute({ ...Object.fromEntries(SC[id].fields.map((f) => [f.key, f.default])), ...over }, "en") as { main: [string, string][] };
  it("computes", () => {
    expect(run("download-time", { size: 1, unit: "GB", speed: 80, eff: 100 }).main[0][1]).toBe("1 min 40 s");
    expect(run("video-file-size", { min: 1, vb: 8, ab: 0 }).main[0][1]).toBe("60 MB");
  });
});

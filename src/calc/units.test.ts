import { describe, expect, it } from "vitest";
import { convert, QUANTITIES as Q } from "./units";

describe("units", () => {
  it("converts", () => {
    expect(convert(Q.length, 1, "in", "cm")).toBeCloseTo(2.54, 10);
    expect(convert(Q.length, 1, "mi", "km")).toBeCloseTo(1.609344, 10);
    expect(convert(Q.weight, 1, "kg", "lb")).toBeCloseTo(2.20462262, 6);
    expect(convert(Q.temperature, 100, "c", "f")).toBeCloseTo(212, 10);
    expect(convert(Q.temperature, -40, "f", "c")).toBeCloseTo(-40, 10);
    expect(convert(Q.temperature, 0, "c", "k")).toBeCloseTo(273.15, 10);
    expect(convert(Q.speed, 100, "kmh", "ms")).toBeCloseTo(27.7778, 3);
    expect(convert(Q.area, 1, "donum", "m2")).toBe(1000);
    expect(convert(Q.data, 1, "GiB", "MB")).toBeCloseTo(1073.741824, 6);
    expect(convert(Q.energy, 1, "kcal", "kj")).toBeCloseTo(4.184, 10);
  });
  it("has the default and common units", () => {
    for (const q of Object.values(Q)) for (const id of [...q.def, ...q.common]) expect(q.units.some((u) => u.id === id), `${q.id}.${id}`).toBe(true);
  });
});

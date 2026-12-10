import { describe, expect, it } from "vitest";
import { aspectLabel, diff, palette, rgbToHsl, toAscii, toHex } from "./analyze";
import type { Img } from "./pixels";

const solid = (w: number, h: number, f: (x: number, y: number) => [number, number, number, number]): Img => {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.set(f(x, y), (y * w + x) * 4);
  return { data, width: w, height: h };
};

describe("analyze", () => {
  it("formats colours", () => {
    expect(toHex([255, 91, 31])).toBe("#ff5b1f");
    expect(rgbToHsl([255, 0, 0])).toEqual([0, 100, 50]);
  });

  it("finds the dominant colours in order", () => {
    const img = solid(10, 10, (x) => (x < 7 ? [255, 0, 0, 255] : [0, 0, 255, 255]));
    const p = palette(img, 4);
    expect(p).toHaveLength(2);
    expect(p[0].hex).toBe("#ff0000");
    expect(p[0].share).toBeCloseTo(0.7);
  });

  it("maps dark pixels to dense characters", () => {
    const img = solid(4, 4, (x) => (x < 2 ? [0, 0, 0, 255] : [255, 255, 255, 255]));
    expect(toAscii(img, 2, "standard", false)).toBe("@");
    expect(toAscii(img, 2, "standard", true)).toBe(" @");
  });

  it("counts changed pixels", () => {
    const a = solid(2, 2, () => [0, 0, 0, 255]);
    const b = solid(2, 2, (x, y) => (x === 0 && y === 0 ? [255, 255, 255, 255] : [0, 0, 0, 255]));
    expect(diff(a, b, 10).changed).toBe(0.25);
  });

  it("labels aspect ratios", () => {
    expect(aspectLabel(1920, 1080)).toBe("16:9");
    expect(aspectLabel(1001, 997)).toBe("1.00:1");
  });
});

import { describe, expect, it } from "vitest";
import { borderColor, chromaKey, extractInk, opaqueBounds, removeColor } from "./keying";
import type { Img } from "./pixels";

const make = (w: number, h: number, f: (x: number, y: number) => [number, number, number]): Img => {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.set([...f(x, y), 255], (y * w + x) * 4);
  return { data, width: w, height: h };
};
const alpha = (img: Img, x: number, y: number) => img.data[(y * img.width + x) * 4 + 3];

// white image with a black ring and white inside it
const ring = () => make(9, 9, (x, y) => (Math.max(Math.abs(x - 4), Math.abs(y - 4)) === 2 ? [0, 0, 0] : [255, 255, 255]));

describe("keying", () => {
  it("guesses the border colour", () => {
    expect(borderColor(ring())).toEqual([255, 255, 255]);
  });

  it("keeps enclosed areas when contiguous", () => {
    const img = ring();
    removeColor(img, [255, 255, 255], 10, 0, true);
    expect(alpha(img, 0, 0)).toBe(0);
    expect(alpha(img, 4, 4)).toBe(255);
    expect(alpha(img, 2, 2)).toBe(255);
  });

  it("removes everywhere when global", () => {
    const img = ring();
    removeColor(img, [255, 255, 255], 10, 0, false);
    expect(alpha(img, 4, 4)).toBe(0);
  });

  it("extracts ink and crops to it", () => {
    const img = ring();
    extractInk(img, 120, [0, 0, 255], 20);
    expect(alpha(img, 0, 0)).toBe(0);
    expect(alpha(img, 2, 2)).toBe(255);
    expect(img.data[(2 * 9 + 2) * 4 + 2]).toBe(255);
    expect(opaqueBounds(img)).toEqual({ x: 2, y: 2, w: 5, h: 5 });
  });

  it("keys out green and suppresses spill", () => {
    const img = make(2, 1, (x) => (x === 0 ? [20, 220, 30] : [200, 180, 150]));
    chromaKey(img, "green", 60, 10, true);
    expect(alpha(img, 0, 0)).toBe(0);
    expect(alpha(img, 1, 0)).toBe(255);
    expect(img.data[5]).toBe(180);
  });
});

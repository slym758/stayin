import { describe, expect, it } from "vitest";
import { blur, duotone, gamma, grayscale, hexToRgb, invert, pixelate, posterize, simulateVision, threshold, type Img } from "./pixels";

const img = (w: number, h: number, px: number[][]): Img => ({ width: w, height: h, data: new Uint8ClampedArray(px.flat()) });

describe("pixels", () => {
  it("greys, inverts and thresholds", () => {
    const a = img(1, 1, [[255, 0, 0, 255]]);
    grayscale(a);
    expect([...a.data]).toEqual([76, 76, 76, 255]);
    invert(a);
    expect(a.data[0]).toBe(179);
    threshold(a, 128);
    expect(a.data[0]).toBe(255);
  });

  it("posterizes to the given number of levels", () => {
    const a = img(1, 1, [[100, 200, 30, 255]]);
    posterize(a, 2);
    expect([...a.data]).toEqual([0, 255, 0, 255]);
  });

  it("maps black and white to the duotone ends", () => {
    const a = img(2, 1, [[0, 0, 0, 255], [255, 255, 255, 255]]);
    duotone(a, hexToRgb("#102030"), hexToRgb("#f0e0d0"));
    expect([...a.data]).toEqual([16, 32, 48, 255, 240, 224, 208, 255]);
  });

  it("keeps black and white under gamma", () => {
    const a = img(2, 1, [[0, 0, 0, 255], [255, 255, 255, 255]]);
    gamma(a, 2);
    expect([...a.data]).toEqual([0, 0, 0, 255, 255, 255, 255, 255]);
  });

  it("blur keeps a flat image flat and spreads a spike", () => {
    const flat = blur(img(3, 1, [[9, 9, 9, 255], [9, 9, 9, 255], [9, 9, 9, 255]]), 1);
    expect(flat.data[4]).toBe(9);
    const spike = blur(img(5, 1, [[0, 0, 0, 255], [0, 0, 0, 255], [255, 255, 255, 255], [0, 0, 0, 255], [0, 0, 0, 255]]), 1);
    expect(spike.data[8]).toBeLessThan(255);
    expect(spike.data[0]).toBeGreaterThan(0);
  });

  it("pixelates blocks to their average", () => {
    const a = img(2, 1, [[0, 0, 0, 255], [200, 100, 50, 255]]);
    pixelate(a, 2);
    expect([...a.data]).toEqual([100, 50, 25, 255, 100, 50, 25, 255]);
  });

  it("simulates colour vision deficiency", () => {
    const [r, g] = simulateVision([255, 0, 0], "protanopia");
    expect(r).toBeLessThan(g + 60);
    expect(simulateVision([200, 200, 200], "deuteranopia").every((v) => Math.abs(v - 200) < 3)).toBe(true);
  });
});

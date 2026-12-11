import { describe, expect, it } from "vitest";
import { inkRatio } from "./blank";

describe("inkRatio", () => {
  it("counts dark pixels", () => {
    const px = new Uint8ClampedArray(4 * 100).fill(255);
    expect(inkRatio(px)).toBe(0);
    px.set([0, 0, 0, 255], 0);
    expect(inkRatio(px)).toBeCloseTo(0.01);
    px.set([0, 0, 0, 0], 4); // transparent counts as paper
    expect(inkRatio(px)).toBeCloseTo(0.01);
  });
});

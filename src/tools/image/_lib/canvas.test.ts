import { describe, expect, it } from "vitest";
import { fitSize, resolveFormat } from "./canvas";

describe("fitSize", () => {
  it("keeps the aspect ratio inside the box", () => {
    expect(fitSize(4000, 3000, 1080, 1080)).toEqual({ width: 1080, height: 810 });
    expect(fitSize(3000, 4000, 1080, 1080)).toEqual({ width: 810, height: 1080 });
  });
  it("never upscales", () => {
    expect(fitSize(640, 480, 1080, 1080)).toEqual({ width: 640, height: 480 });
  });
});

describe("resolveFormat", () => {
  it("keeps encodable formats and falls back to PNG", () => {
    expect(resolveFormat("keep", "image/jpeg")).toBe("image/jpeg");
    expect(resolveFormat("keep", "image/heic")).toBe("image/png");
    expect(resolveFormat("image/webp", "image/png")).toBe("image/webp");
  });
});

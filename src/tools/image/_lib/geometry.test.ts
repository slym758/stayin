import { describe, expect, it } from "vitest";
import { fractionToPixels, gridLayout, gridTiles, parseRatio, ratioCrop, stripLayout } from "./geometry";
import { encodeIco } from "./ico";

describe("geometry", () => {
  it("parses ratios", () => {
    expect(parseRatio("16:9")).toBeCloseTo(16 / 9);
    expect(parseRatio("4/5")).toBeCloseTo(0.8);
    expect(parseRatio("free")).toBeNull();
  });

  it("crops the largest box of a ratio", () => {
    expect(ratioCrop(4000, 3000, 1)).toEqual({ x: 500, y: 0, w: 3000, h: 3000 });
    expect(ratioCrop(1000, 1000, 16 / 9, "top")).toEqual({ x: 0, y: 0, w: 1000, h: 563 });
  });

  it("clamps fractional crops to the image", () => {
    expect(fractionToPixels({ x: 0.5, y: 0.5, w: 0.9, h: 0.9 }, 100, 50)).toEqual({ x: 50, y: 25, w: 50, h: 25 });
  });

  it("splits into tiles that cover every pixel", () => {
    const t = gridTiles(10, 7, 2, 3);
    expect(t).toHaveLength(6);
    expect(t.reduce((n, r) => n + r.w * r.h, 0)).toBe(70);
  });

  it("stitches a column with matched widths", () => {
    const { canvas, places } = stripLayout([{ width: 200, height: 100 }, { width: 100, height: 300 }], "vertical", 10, "start", true);
    expect(places[0]).toEqual({ x: 0, y: 0, w: 100, h: 50 });
    expect(places[1]).toEqual({ x: 0, y: 60, w: 100, h: 300 });
    expect(canvas).toEqual({ width: 100, height: 360 });
  });

  it("fits images into grid cells", () => {
    const { canvas, places } = gridLayout([{ width: 200, height: 100 }, { width: 50, height: 100 }, { width: 10, height: 10 }], 2, 100, 10);
    expect(canvas).toEqual({ width: 230, height: 230 });
    expect(places[0]).toEqual({ x: 10, y: 35, w: 100, h: 50 });
    expect(places[2].y).toBe(120);
  });
});

describe("ico", () => {
  it("writes a directory that points at each PNG", () => {
    const a = new Uint8Array([1, 2, 3]);
    const b = new Uint8Array([4, 5]);
    const ico = encodeIco([{ size: 16, png: a }, { size: 256, png: b }]);
    const v = new DataView(ico.buffer);
    expect(v.getUint16(2, true)).toBe(1);
    expect(v.getUint16(4, true)).toBe(2);
    expect(ico[6]).toBe(16);
    expect(ico[22]).toBe(0);
    expect(v.getUint32(6 + 12, true)).toBe(38);
    expect([...ico.slice(38, 41)]).toEqual([1, 2, 3]);
    expect([...ico.slice(41)]).toEqual([4, 5]);
  });
});

import { dragRect, initialRect } from "./geometry";

describe("dragRect", () => {
  const r = { x: 0.2, y: 0.2, w: 0.4, h: 0.4 };
  it("moves inside the image", () => {
    expect(dragRect(r, "move", 0.9, -0.9, null)).toEqual({ x: 0.6, y: 0, w: 0.4, h: 0.4 });
  });
  it("resizes from a corner keeping the opposite corner", () => {
    const out = dragRect(r, "nw", -0.1, 0.1, null);
    expect(out.x).toBeCloseTo(0.1);
    expect(out.x + out.w).toBeCloseTo(0.6);
    expect(out.y + out.h).toBeCloseTo(0.6);
  });
  it("keeps the aspect and stays inside", () => {
    const out = dragRect(r, "se", 0.9, 0, 2);
    expect(out.w / out.h).toBeCloseTo(2);
    expect(out.x + out.w).toBeLessThanOrEqual(1.0000001);
  });
  it("starts with a centred box of the aspect", () => {
    const a = initialRect(0.5);
    expect(a.w / a.h).toBeCloseTo(0.5);
    expect(a.h).toBeLessThanOrEqual(0.9);
  });
});

import { slugName } from "./compose";
it("slugs file names", () => {
  expect(slugName("Kedi Fotoğrafı (1).PNG")).toBe("kedi-fotografi-1");
  expect(slugName("!!!.png")).toBe("image");
});

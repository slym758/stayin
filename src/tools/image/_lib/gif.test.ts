import { expect, it } from "vitest";
import { decodeGif, encodeGif } from "./gif";

const frame = (w: number, h: number, rgb: [number, number, number], delay: number) => {
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) rgba.set([...rgb, 255], i * 4);
  return { rgba, delay };
};

it("round-trips frames, size and timing", () => {
  const bytes = encodeGif([frame(8, 6, [255, 0, 0], 120), frame(8, 6, [0, 0, 255], 300)], 8, 6, { colors: 16, loop: 0 });
  expect(String.fromCharCode(...bytes.slice(0, 6))).toBe("GIF89a");
  const gif = decodeGif(bytes.slice().buffer);
  expect(gif.width).toBe(8);
  expect(gif.frames).toHaveLength(2);
  expect([...gif.frames[0].rgba.slice(0, 3)]).toEqual([255, 0, 0]);
  expect([...gif.frames[1].rgba.slice(0, 3)]).toEqual([0, 0, 255]);
  expect(gif.frames[1].delay).toBe(300);
});

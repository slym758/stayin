import { expect, it } from "vitest";
import { placement } from "./run";

it("covers by cropping and contains by padding", () => {
  expect(placement(2000, 1000, 1080, 1080, "cover")).toEqual({ x: -540, y: 0, w: 2160, h: 1080 });
  expect(placement(2000, 1000, 1080, 1080, "contain")).toEqual({ x: 0, y: 270, w: 1080, h: 540 });
});

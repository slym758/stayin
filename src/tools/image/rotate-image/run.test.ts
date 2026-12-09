import { expect, it } from "vitest";
import { rotatedSize } from "./run";

it("swaps width and height on quarter turns", () => {
  expect(rotatedSize(400, 300, 90)).toEqual({ width: 300, height: 400 });
  expect(rotatedSize(400, 300, 180)).toEqual({ width: 400, height: 300 });
});

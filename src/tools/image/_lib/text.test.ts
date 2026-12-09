import { expect, it } from "vitest";
import { anchorBox, wrap } from "./text";

const m = (t: string) => t.length * 10;

it("wraps on words and keeps line breaks", () => {
  expect(wrap(m, "bir iki üç dört", 70)).toEqual(["bir iki", "üç dört"]);
  expect(wrap(m, "a\n\nb", 100)).toEqual(["a", "", "b"]);
});

it("splits a word longer than the line", () => {
  expect(wrap(m, "abcdefghij", 40)).toEqual(["abcd", "efgh", "ij"]);
});

it("anchors boxes", () => {
  expect(anchorBox("br", 100, 50, 20, 10, 5)).toEqual({ x: 75, y: 35, align: "right" });
  expect(anchorBox("mc", 100, 50, 20, 10, 5)).toEqual({ x: 40, y: 20, align: "center" });
});

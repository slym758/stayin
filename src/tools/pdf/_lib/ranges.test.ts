import { expect, it } from "vitest";
import { parseRanges } from "./ranges";

it("splits every page when empty", () => {
  expect(parseRanges("", 3)).toEqual([[0], [1], [2]]);
});

it("parses ranges, singles and open ends", () => {
  expect(parseRanges("1-2, 4, 5-", 6)).toEqual([[0, 1], [3], [4, 5]]);
  expect(parseRanges("-2", 6)).toEqual([[0, 1]]);
});

it("clamps to the document and rejects garbage", () => {
  expect(parseRanges("3-99", 4)).toEqual([[2, 3]]);
  expect(() => parseRanges("abc", 4)).toThrow();
  expect(() => parseRanges("9", 4)).toThrow();
});

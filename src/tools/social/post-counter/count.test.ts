import { expect, it } from "vitest";
import { graphemes, hashtags, xLength } from "./count";

it("weights X posts like X does", () => {
  expect(xLength("merhaba")).toBe(7);
  expect(xLength("şçğüöı")).toBe(6);
  expect(xLength("bak https://example.com/a/very/long/path?x=1")).toBe(27);
  expect(xLength("👍🏽")).toBe(2);
  expect(xLength("日本")).toBe(4);
});

it("counts graphemes and hashtags", () => {
  expect(graphemes("👨‍👩‍👧 ok")).toBe(4);
  expect(hashtags("#İstanbul #kahve #kahve test")).toEqual(["#İstanbul", "#kahve"]);
});

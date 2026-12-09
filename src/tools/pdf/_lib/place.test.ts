import { expect, it } from "vitest";
import { pageLabel, placeText } from "./place";

it("places text at corners and centre", () => {
  expect(placeText("bottom-center", 600, 800, 100, 10, 30)).toEqual({ x: 250, y: 30 });
  expect(placeText("top-right", 600, 800, 100, 10, 30)).toEqual({ x: 470, y: 760 });
  expect(placeText("top-left", 600, 800, 100, 10, 30)).toEqual({ x: 30, y: 760 });
});

it("fills page label templates", () => {
  expect(pageLabel("Sayfa {n} / {total}", 3, 12)).toBe("Sayfa 3 / 12");
  expect(pageLabel("- {n} -", 7, 9)).toBe("- 7 -");
});

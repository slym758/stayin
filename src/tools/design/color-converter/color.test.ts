import { expect, it } from "vitest";
import { contrast, formats, parseColor } from "./color";

it("parses and formats the brand orange", () => {
  const c = parseColor("#ff5b1f")!;
  expect(c).toEqual({ r: 255, g: 91, b: 31, a: 1 });
  expect(formats(c)).toEqual({ hex: "#FF5B1F", rgb: "rgb(255, 91, 31)", hsl: "hsl(16, 100%, 56%)" });
  expect(parseColor("rgb(255 91 31)")).toEqual(c);
  expect(formats(parseColor("hsl(16, 100%, 56%)")!).hex).toBe("#FF5A1F");
});

it("handles short hex, alpha and garbage", () => {
  expect(parseColor("#fff8")).toEqual({ r: 255, g: 255, b: 255, a: 0.53 });
  expect(parseColor("nope")).toBeNull();
});

it("computes WCAG contrast", () => {
  expect(contrast(parseColor("#000")!, parseColor("#fff")!)).toBe(21);
});

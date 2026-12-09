import { expect, it } from "vitest";
import { formatLabels, kindOf, primaryKind, type FormatKind } from "./formats";

const label = (k: FormatKind) => `<${k}>`;

it("names short lists and collapses long ones to their kind", () => {
  expect(formatLabels(["application/pdf"], label)).toEqual(["PDF"]);
  expect(formatLabels(["image/jpeg", "image/png"], label)).toEqual(["JPG", "PNG"]);
  expect(formatLabels(["image/jpeg", "image/png", "image/webp", "image/gif"], label)).toEqual(["<image>"]);
  expect(formatLabels(["image/*"], label)).toEqual(["<image>"]);
  expect(formatLabels(["application/zip", "application/x-zip-compressed"], label)).toEqual(["ZIP"]);
  expect(formatLabels(["*/*"], label)).toEqual(["<any>"]);
});

it("groups tools by their main input", () => {
  expect(kindOf("text/csv")).toBe("data");
  expect(kindOf("audio/*")).toBe("audio");
  expect(primaryKind([])).toBe("none");
  expect(primaryKind(["application/pdf"])).toBe("pdf");
});

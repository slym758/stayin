import { expect, it } from "vitest";
import { processLines, type LineOptions } from "./lines";

const base: LineOptions = { trim: true, dropEmpty: true, dedupe: true, ignoreCase: false, sort: "none" };

it("trims, drops empties and removes duplicates", () => {
  expect(processLines(" a \n\nb\na\nA", base)).toBe("a\nb\nA");
  expect(processLines("a\nA", { ...base, ignoreCase: true })).toBe("a");
});

it("sorts naturally and by Turkish alphabet", () => {
  expect(processLines("item10\nitem2\nitem1", { ...base, sort: "az" })).toBe("item1\nitem2\nitem10");
  expect(processLines("ç\nd\nc", { ...base, sort: "az" }, "tr")).toBe("c\nç\nd");
});

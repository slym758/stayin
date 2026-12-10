import { describe, expect, it } from "vitest";
import { jsonDiff } from "./diff";
import { parseBase, toBase } from "@/tools/developer/number-base-converter/ui";

describe("jsonDiff", () => {
  it("finds added, removed and changed paths", () => {
    const d = jsonDiff({ a: 1, b: { c: 2, d: 3 }, l: [1, 2] }, { a: 1, b: { c: 5 }, l: [1, 2, 3], "x-y": true });
    expect(d.map((c) => `${c.kind} ${c.path}`)).toEqual(["changed $.b.c", "removed $.b.d", "added $.l[2]", 'added $["x-y"]']);
  });
  it("can ignore array order", () => {
    expect(jsonDiff([1, 2, { a: 1 }], [{ a: 1 }, 2, 1], true)).toEqual([]);
    expect(jsonDiff([1, 2], [2, 3], true).map((c) => c.kind)).toEqual(["removed", "added"]);
  });
});
describe("number bases", () => {
  it("round-trips big numbers", () => {
    expect(toBase(parseBase("0xFF_FF", 16)!, 2)).toBe("1111111111111111");
    expect(parseBase("12345678901234567890", 10)!.toString(36)).toBe(toBase(parseBase("12345678901234567890", 10)!, 36));
    expect(parseBase("102", 2)).toBeNull();
    expect(toBase(parseBase("-z", 36)!, 10)).toBe("-35");
  });
});

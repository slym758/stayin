import { describe, expect, it } from "vitest";
import { diffStats, diffText, unified } from "./diff";

describe("diff", () => {
  it("diffs lines", () => {
    const p = diffText("a\nb\nc", "a\nx\nc", "line");
    expect(p.map((x) => x.kind)).toEqual(["same", "del", "add", "same"]);
    expect(diffStats(p, "line")).toEqual({ added: 1, removed: 1 });
    expect(unified(p)).toBe("  a\n- b\n+ x\n  c");
  });
  it("diffs words and handles empty sides", () => {
    expect(diffText("the red car", "the blue car", "word").filter((x) => x.kind !== "same").map((x) => x.value)).toEqual(["red", "blue"]);
    expect(diffText("", "a", "char")).toEqual([{ kind: "add", value: "a" }]);
    expect(diffText("a", "", "char")).toEqual([{ kind: "del", value: "a" }]);
    expect(diffText("", "", "char")).toEqual([]);
  });
  it("can ignore case", () => expect(diffText("Hello", "hello", "line", { ignoreCase: true }).every((x) => x.kind === "same")).toBe(true));
});

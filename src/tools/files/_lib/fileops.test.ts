import { describe, expect, it } from "vitest";
import { compareBytes, findBytes, hexDump, parseNeedle, renameOne, uniqueNames } from "./fileops";

const R = { pattern: "{name}", find: "", replace: "", start: 1, pad: 3, case: "keep" as const, slug: false };

describe("file ops", () => {
  it("dumps hex", () => {
    expect(hexDump(new TextEncoder().encode("PK\u0003\u0004hello"))).toBe("00000000  50 4b 03 04 68 65 6c 6c 6f                       PK..hello");
  });
  it("finds bytes", () => {
    const b = new TextEncoder().encode("abcabc");
    expect(findBytes(b, parseNeedle("bc"))).toEqual([1, 4]);
    expect(findBytes(b, parseNeedle("61 62"))).toEqual([0, 3]);
  });
  it("renames with patterns", () => {
    const t = new Date(2026, 11, 11).getTime();
    expect(renameOne("Tatil Fotoğrafı.JPG", 0, t, { ...R, pattern: "{date}_{n}_{name}" })).toBe("2026-12-11_001_Tatil Fotoğrafı.jpg");
    expect(renameOne("Tatil Fotoğrafı.JPG", 4, t, { ...R, slug: true, case: "lower" })).toBe("tatil-fotografi.jpg");
    expect(renameOne("a b.txt", 0, t, { ...R, find: " ", replace: "_" })).toBe("a_b.txt");
    expect(renameOne("rapor.pdf", 1, t, { ...R, pattern: "doc-{n}.{ext}", pad: 2 })).toBe("doc-02.pdf");
    expect(uniqueNames(["a.jpg", "A.jpg", "a.jpg"])).toEqual(["a.jpg", "A (2).jpg", "a (3).jpg"]);
  });
  it("compares bytes", () => {
    expect(compareBytes(Uint8Array.of(1, 2, 3), Uint8Array.of(1, 2, 3))).toEqual({ first: -1, diff: 0 });
    expect(compareBytes(Uint8Array.of(1, 9, 3), Uint8Array.of(1, 2, 3, 4))).toEqual({ first: 1, diff: 2 });
  });
});

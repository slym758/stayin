import { describe, expect, it } from "vitest";
import { BRAILLE_BLANK as B, formatHashtags, keepLineBreaks, splitThread } from "./social";

describe("social helpers", () => {
  it("keeps blank lines", () => {
    expect(keepLineBreaks("Merhaba\n\n\nDünya  \n  girinti")).toBe(`Merhaba\n${B}\n${B}\nDünya\n\u00a0\u00a0girinti`);
    expect(keepLineBreaks("\n\na\n\n")).toBe("a");
  });
  it("formats hashtags", () => {
    const o = { style: "lower" as const, prefix: true, dedupe: true, max: 0, sep: "space" as const };
    expect(formatHashtags("#İstanbul, kahve; Kahve #yeni-yıl", o)).toEqual(["#istanbul", "#kahve", "#yeniyıl"]);
    expect(formatHashtags("a b c d", { ...o, max: 2 })).toEqual(["#a", "#b"]);
    expect(formatHashtags("çay saati", { ...o, style: "camel", prefix: false })).toEqual(["Çay", "Saati"]);
  });
  it("splits threads at sentence boundaries", () => {
    const text = "Birinci cümle burada. İkinci cümle biraz daha uzun olsun. Üçüncü cümle de var!";
    const parts = splitThread(text, 50, "slash");
    expect(parts.every((p) => [...p].length <= 50)).toBe(true);
    expect(parts[0]).toBe("Birinci cümle burada. 1/3");
    expect(parts.at(-1)).toMatch(/3\/3$/);
    expect(splitThread("kısa", 280, "slash")).toEqual(["kısa"]);
    expect(splitThread("x".repeat(100), 40, "none").every((p) => p.length <= 40)).toBe(true);
  });
});

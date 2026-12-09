import { describe, expect, it } from "vitest";
import { countText } from "./count";

describe("countText", () => {
  it("counts Turkish text", () => {
    const s = countText("Merhaba dünya. Bugün hava çok güzel!\n\nİkinci paragraf.", "tr");
    expect(s.words).toBe(8);
    expect(s.sentences).toBe(3);
    expect(s.paragraphs).toBe(2);
    expect(s.readingMinutes).toBe(1);
  });
  it("counts emoji as one character", () => {
    expect(countText("a👍🏽", "en").characters).toBe(2);
  });
  it("handles empty text", () => {
    expect(countText("", "en")).toMatchObject({ words: 0, characters: 0, readingMinutes: 0 });
  });
});

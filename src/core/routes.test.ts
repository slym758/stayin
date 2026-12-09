import { describe, expect, it } from "vitest";
import { switchLocalePath } from "./routes";

const cats = [{ id: "image", slug: { tr: "resim", en: "image" } }];
const tools = [{ category: "image", slug: { tr: "resim-sikistir", en: "compress-image" } }];

describe("switchLocalePath", () => {
  it("translates tool, category and fixed pages", () => {
    expect(switchLocalePath("/tr/resim/resim-sikistir/", "en", cats, tools)).toBe("/en/image/compress-image/");
    expect(switchLocalePath("/en/image/", "tr", cats, tools)).toBe("/tr/resim/");
    expect(switchLocalePath("/tr/favorites/", "en", cats, tools)).toBe("/en/favorites/");
  });
  it("falls back to home for unknown paths", () => {
    expect(switchLocalePath("/tr/yok/", "en", cats, tools)).toBe("/en/");
    expect(switchLocalePath("/", "tr", cats, tools)).toBe("/tr/");
  });
});

import { expect, it } from "vitest";
import { PATTERN_KINDS, patternCss, patternTile } from "./patterns";

it("makes a valid tile for every kind", () => {
  for (const k of PATTERN_KINDS) {
    const svg = patternTile(k, 40, "#ff5b1f", "#ffffff", 2);
    expect(svg).toMatch(/^<svg [^>]*width="40"/);
    expect(svg.endsWith("</svg>")).toBe(true);
    expect(svg).toContain("#ff5b1f");
  }
});

it("skips the background when transparent and encodes CSS safely", () => {
  const svg = patternTile("dots", 20, "#000", "transparent", 2);
  expect(svg).not.toContain("<rect");
  const css = patternCss(svg, 20);
  expect(css).not.toMatch(/[<>#]/.source === "" ? /x^/ : /url\("data:image\/svg\+xml,[^"]*[<>#]/);
  expect(css).toContain("background-size: 20px 20px;");
});

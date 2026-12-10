import { describe, expect, it } from "vitest";
import { contrast, cssText, fixContrast, fluidClamp, harmony, parseColor, ramp, rgba, shade, typeScale, wcag } from "./css";

describe("design css helpers", () => {
  it("formats colours", () => {
    expect(rgba("#ff5b1f", 0.4)).toBe("rgba(255, 91, 31, 0.4)");
    expect(rgba("#FF5B1F", 1)).toBe("#ff5b1f");
    expect(shade("#808080", 10)).toBe("#999999");
  });
  it("writes css text", () => {
    expect(cssText({ boxShadow: "0 1px 2px #000", borderRadius: "8px", color: undefined })).toBe("box-shadow: 0 1px 2px #000;\nborder-radius: 8px;");
    expect(cssText({ color: "red" }, ".a")).toBe(".a {\n  color: red;\n}");
  });
  it("makes fluid clamp values", () => {
    // 16px at 320px → 24px at 1280px: slope 8/960 = 0.8333vw, intercept 16 - 2.6667 = 13.333px
    expect(fluidClamp(16, 24, 320, 1280)).toBe("clamp(1rem, 0.8333rem + 0.8333vw, 1.5rem)");
    expect(fluidClamp(16, 24, 320, 1280, 16, "px")).toBe("clamp(16px, 13.33px + 0.8333vw, 24px)");
  });
  it("builds scales and palettes", () => {
    const s = typeScale(16, 1.25, 1, 2);
    expect(s.map((x) => x.px)).toEqual([12.8, 16, 20, 25]);
    expect(harmony("#ff0000", "triadic")).toEqual(["#FF0000", "#00FF00", "#0000FF"]);
    expect(harmony("#ff0000", "complementary")[2]).toBe("#00FFFF");
    expect(ramp("#ff5b1f")).toHaveLength(11);
  });
  it("checks and fixes contrast", () => {
    expect(contrast(parseColor("#000")!, parseColor("#fff")!)).toBe(21);
    expect(wcag(4.6)).toMatchObject({ aaNormal: true, aaaNormal: false });
    const fixed = fixContrast("#999999", "#ffffff")!;
    expect(contrast(parseColor(fixed)!, parseColor("#fff")!)).toBeGreaterThanOrEqual(4.5);
    expect(fixContrast("#777777", "#777777", 22)).toBeNull();
  });
});

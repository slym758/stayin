import { describe, expect, it } from "vitest";
import { canConnect, matchesMime, toAcceptAttribute } from "./mime";

describe("mime", () => {
  it("matches wildcards and parameters", () => {
    expect(matchesMime("image/*", "image/png")).toBe(true);
    expect(matchesMime("image/png", "image/jpeg")).toBe(false);
    expect(matchesMime("text/plain", "text/plain; charset=utf-8")).toBe(true);
    expect(matchesMime("*/*", "application/pdf")).toBe(true);
  });
  it("connects a generic producer to a specific consumer", () => {
    expect(canConnect(["image/*"], ["image/png"])).toBe(true);
    expect(canConnect(["application/json"], ["image/*"])).toBe(false);
  });
  it("builds the accept attribute", () => {
    expect(toAcceptAttribute(["image/png", "image/jpeg"])).toBe("image/png,image/jpeg");
    expect(toAcceptAttribute(["*/*"])).toBe("");
  });
});

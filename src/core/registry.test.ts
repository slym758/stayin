import { describe, expect, it } from "vitest";
import { toolMetas, toolPaths } from "@/tools/metas.generated";
import { runLoaders } from "@/tools/run-loaders.generated";
import { toolUis } from "@/tools/ui-loaders.generated";
import { categories } from "./categories";
import { icons } from "./icons";
import { locales } from "@/i18n/config";

// These checks are what keep 500+ tools consistent: a new tool that
// forgets a translation, reuses a slug or lies about chaining fails here.
describe("tool registry", () => {
  it("has tools", () => {
    expect(toolMetas.length).toBeGreaterThan(0);
  });

  for (const meta of toolMetas) {
    describe(meta.id, () => {
      it("lives in the folder its meta describes", () => {
        expect(toolPaths[meta.id]).toBe(`${meta.category}/${meta.id}`);
      });
      it("uses a known category and icon", () => {
        expect(categories.map((c) => c.id)).toContain(meta.category);
        expect(Object.keys(icons)).toContain(meta.icon);
      });
      it("is translated into every language", () => {
        for (const l of locales) {
          for (const field of ["slug", "name", "summary", "howItWorks"] as const) {
            expect(meta[field][l]?.trim(), `${field}.${l}`).toBeTruthy();
          }
          expect(meta.keywords[l]?.length, `keywords.${l}`).toBeGreaterThan(0);
          expect(meta.slug[l]).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        }
      });
      it("is chainable exactly when it has a run module", () => {
        expect(meta.chainable).toBe(meta.id in runLoaders);
        if (meta.chainable) expect(meta.io.produces.length).toBeGreaterThan(0);
        if (meta.worker) expect(meta.chainable).toBe(true);
      });
      it("has a UI", () => {
        expect(meta.id in toolUis).toBe(true);
      });
    });
  }

  it("has unique slugs inside each category and language", () => {
    for (const l of locales) {
      const seen = new Set<string>();
      for (const t of toolMetas) {
        const key = `${t.category}/${t.slug[l]}`;
        expect(seen.has(key), key).toBe(false);
        seen.add(key);
      }
    }
  });

  it("has unique, valid category slugs and full translations", () => {
    for (const l of locales) {
      const slugs = categories.map((c) => c.slug[l]);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const c of categories) {
        expect(c.slug[l]).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(c.name[l]).toBeTruthy();
        expect(["favorites", "recent", "chains"]).not.toContain(c.slug[l]);
      }
    }
  });
});

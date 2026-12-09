import { describe, expect, it } from "vitest";
import { nextToolsFor, runChain, validateChain, ChainError } from "./chain";
import type { ToolMeta, ToolRunModule } from "./types";

const base = { slug: { tr: "x", en: "x" }, name: { tr: "x", en: "x" }, summary: { tr: "", en: "" }, keywords: { tr: [] as string[], en: [] as string[] }, howItWorks: { tr: "", en: "" } } satisfies Partial<ToolMeta>;
const meta = (id: string, accepts: string[], produces: string[], chainable = true): ToolMeta => ({ ...base, icon: "image", id, category: "text", io: { accepts, produces }, chainable });

const upper = meta("upper", ["text/plain"], ["text/plain"]);
const exclaim = meta("exclaim", ["text/plain"], ["text/plain"]);
const toImage = meta("to-image", ["text/plain"], ["image/png"]);
const viewer = meta("viewer", ["text/plain"], [], false);
const metas = [upper, exclaim, toImage, viewer];

const mods: Record<string, ToolRunModule<Record<string, unknown>>> = {
  upper: { defaults: {}, run: async (fs) => Promise.all(fs.map(async (f) => new File([(await f.text()).toUpperCase()], f.name, { type: "text/plain" }))) },
  exclaim: { defaults: { mark: "!" }, run: async (fs, o) => Promise.all(fs.map(async (f) => new File([(await f.text()) + String(o.mark)], f.name, { type: "text/plain" }))) },
};

describe("chains", () => {
  it("runs steps in order and merges options over defaults", async () => {
    const [out] = await runChain(
      [{ toolId: "upper" }, { toolId: "exclaim", options: { mark: "?" } }],
      [new File(["hi"], "a.txt", { type: "text/plain" })],
      metas,
      async (id) => mods[id],
    );
    expect(await out.text()).toBe("HI?");
  });

  it("rejects steps that can't open the previous output", () => {
    const err = validateChain([{ toolId: "to-image" }, { toolId: "upper" }], metas);
    expect(err).toBeInstanceOf(ChainError);
    expect(err?.stepIndex).toBe(1);
  });

  it("rejects tools that are not chainable", () => {
    expect(validateChain([{ toolId: "viewer" }], metas)?.stepIndex).toBe(0);
  });

  it("suggests only compatible, chainable next tools", () => {
    expect(nextToolsFor(upper, metas).map((m) => m.id)).toEqual(["exclaim", "to-image"]);
  });
});

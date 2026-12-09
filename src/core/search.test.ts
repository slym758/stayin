import { describe, expect, it } from "vitest";
import { createToolSearch, fold } from "./search";
import type { CatalogTool } from "./catalog";

const tool = (id: string, name: string, keywords: string[], altKeywords: string[] = []): CatalogTool => ({
  id, name, keywords, altKeywords, summary: "", category: "image", icon: "image", slug: { tr: id, en: id },
  accepts: [], produces: [], chainable: false, worker: false, multiple: false, featured: true, ai: false,
});

describe("search", () => {
  it("folds Turkish characters", () => {
    expect(fold("SIKIŞTIR İzmir")).toBe("sikistir izmir");
  });
  it("finds tools without Turkish characters and by keyword", () => {
    const search = createToolSearch([tool("a", "Resim sıkıştır", ["küçült"]), tool("b", "PDF birleştir", ["merge"])]);
    expect(search("sikistir")[0]?.id).toBe("a");
    expect(search("kucult")[0]?.id).toBe("a");
    expect(search("pdf birl")[0]?.id).toBe("b");
  });
  it("finds tools by their name in the other language", () => {
    const search = createToolSearch([tool("a", "Resim sıkıştır", [], ["Compress image"]), tool("b", "PDF birleştir", [], ["Merge PDF", "combine pdf"])]);
    expect(search("merge pdf")[0]?.id).toBe("b");
    expect(search("compress")[0]?.id).toBe("a");
  });
});

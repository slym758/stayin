import { describe, expect, it } from "vitest";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { inspectPdf, sizeLabel } from "./info";

describe("pdf inspector", () => {
  it("names sheet sizes", () => {
    expect(sizeLabel(595.28, 841.89)).toBe("A4 · 210 × 297 mm");
    expect(sizeLabel(841.89, 595.28)).toBe("A4 ↔ · 297 × 210 mm");
    expect(sizeLabel(300, 300)).toBe("106 × 106 mm");
  });
  it("reads pages, fonts, fields and metadata", async () => {
    const d = await PDFDocument.create();
    const f = await d.embedFont(StandardFonts.Helvetica);
    d.addPage([595.28, 841.89]).drawText("hi", { font: f });
    d.addPage([595.28, 841.89]);
    d.addPage([612, 792]).setRotation({ type: "degrees", angle: 90 } as never);
    d.getForm().createTextField("ad").addToPage(d.getPage(0));
    d.setTitle("Rapor");
    const info = await inspectPdf(await d.save());
    expect(info.version).toBe("1.7");
    expect(info.pages).toBe(3);
    expect(info.sizes[0]).toEqual({ label: "A4 · 210 × 297 mm", count: 2 });
    expect(info.rotated).toBe(1);
    expect(info.fonts).toContain("Helvetica");
    expect(info.formFields).toBe(1);
    expect(info.meta.title).toBe("Rapor");
    expect(info.encrypted).toBe(false);
  });
});

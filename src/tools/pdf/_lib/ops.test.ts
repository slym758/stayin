import { describe, expect, it } from "vitest";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { addMargins, batesLabel, booklet, bookletOrder, cropPages, deletePages, duplicatePages, extractPages, fillTokens, interleave, MM, nUp, oddEven, readMeta, resizePages, reversePages, stampPages, stripMeta } from "./ops";

/** n pages whose width encodes their 1-based number, so order can be checked. */
async function sample(n: number, h = 800) {
  const d = await PDFDocument.create();
  for (let i = 1; i <= n; i++) d.addPage([100 + i, h]);
  return d;
}
const widths = (d: PDFDocument) => d.getPages().map((p) => p.getWidth() - 100);

describe("pdf page ops", () => {
  it("extracts, deletes, reverses, duplicates", async () => {
    const d = await sample(6);
    expect(widths(await extractPages(d, "5, 1-2"))).toEqual([1, 2, 5]);
    expect(widths(await deletePages(d, "2-3, 6"))).toEqual([1, 4, 5]);
    await expect(deletePages(d, "1-")).rejects.toThrow("PDF_ALL_PAGES");
    expect(widths(await reversePages(d))).toEqual([6, 5, 4, 3, 2, 1]);
    expect(widths(await duplicatePages(await sample(2), 2, "each"))).toEqual([1, 1, 2, 2]);
    expect(widths(await duplicatePages(await sample(2), 2, "whole"))).toEqual([1, 2, 1, 2]);
    expect(widths(await oddEven(d, "odd"))).toEqual([1, 3, 5]);
    expect(widths(await oddEven(d, "even"))).toEqual([2, 4, 6]);
  });
  it("interleaves two scans", async () => {
    const a = await sample(3), b = await sample(3);
    expect(widths(await interleave(a, b, true))).toEqual([1, 3, 2, 2, 3, 1]);
    expect(widths(await interleave(a, await sample(1), false))).toEqual([1, 1, 2, 3]);
  });
  it("orders booklets for saddle stitching", () => {
    expect(bookletOrder(8)).toEqual([[7, 0], [1, 6], [5, 2], [3, 4]]);
    expect(bookletOrder(5).length).toBe(4); // padded to 8 pages → 2 sheets, 4 sides
  });
  it("lays out n-up and booklet sheets", async () => {
    const d = await sample(9, 842);
    const four = await nUp(d, 4, "A4", false);
    expect(four.getPageCount()).toBe(3);
    const a4 = await PDFDocument.create();
    for (let i = 0; i < 9; i++) a4.addPage([595, 842]);
    const two = await nUp(a4, 2, "A4", true);
    expect(two.getPageCount()).toBe(5);
    expect(two.getPage(0).getWidth()).toBeGreaterThan(two.getPage(0).getHeight()); // portrait pages 2-up → landscape sheet
    const b = await booklet(await sample(6), "A4");
    expect(b.getPageCount()).toBe(4);
  });
  it("crops, resizes and adds margins", async () => {
    const d = await sample(2);
    cropPages(d, [10, 0, 10, 0], "1");
    expect(d.getPage(0).getCropBox().height).toBeCloseTo(800 - 20 * MM, 3);
    expect(d.getPage(1).getCropBox().height).toBe(800);
    expect(() => cropPages(d, [200, 0, 200, 0])).toThrow("PDF_CROP_TOO_MUCH");
    const r = await resizePages(await sample(1, 300), "A4", "auto");
    expect(Math.round(r.getPage(0).getWidth())).toBe(595);
    const m = await addMargins(await sample(1), [10, 10, 10, 10]);
    expect(m.getPage(0).getHeight()).toBeCloseTo(800 + 20 * MM, 3);
  });
  it("stamps text and labels", async () => {
    expect(fillTokens("{file} · {n}/{total} · {date}", 2, 9, "11.12.2026", "a.pdf")).toBe("a.pdf · 2/9 · 11.12.2026");
    expect(batesLabel("ACME-", 42, 6)).toBe("ACME-000042");
    const d = await sample(2);
    const f = await d.embedFont(StandardFonts.Helvetica);
    stampPages(d, f, [{ text: "{n}", position: "bottom-right", size: 10 }], (i, t) => (s) => fillTokens(s, i + 1, t, "", ""));
    expect((await d.save()).length).toBeGreaterThan(500);
  });
  it("reads and strips metadata", async () => {
    const d = await sample(1);
    d.setTitle("Gizli rapor"); d.setAuthor("Ayşe");
    expect(readMeta(d).title).toBe("Gizli rapor");
    const back = await PDFDocument.load(await stripMeta(d).save(), { updateMetadata: false });
    expect(back.getTitle() ?? "").toBe("");
    expect(back.getAuthor() ?? "").toBe("");
  });
});

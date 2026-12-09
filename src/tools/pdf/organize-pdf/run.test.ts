import { PDFDocument } from "pdf-lib";
import { expect, it } from "vitest";
import mod, { applyPlan } from "./run";

async function samplePdf(n: number) {
  const doc = await PDFDocument.create();
  for (let i = 0; i < n; i++) doc.addPage([100 + i * 10, 200]);
  return new File([(await doc.save()) as BlobPart], "s.pdf", { type: "application/pdf" });
}

it("falls back to every page when the plan is empty or invalid", () => {
  expect(applyPlan(2, [])).toEqual([{ index: 0, rotate: 0 }, { index: 1, rotate: 0 }]);
  expect(applyPlan(2, [{ index: 5, rotate: 0 }])).toHaveLength(2);
});

it("reorders, rotates and drops pages", async () => {
  const [out] = await mod.run([await samplePdf(3)], { pages: [{ index: 2, rotate: 90 }, { index: 0, rotate: -90 }] });
  const doc = await PDFDocument.load(await out.arrayBuffer());
  expect(doc.getPageCount()).toBe(2);
  expect(doc.getPage(0).getWidth()).toBe(120);
  expect(doc.getPage(0).getRotation().angle).toBe(90);
  expect(doc.getPage(1).getRotation().angle).toBe(270);
});

it("rejects encrypted-looking garbage as invalid", async () => {
  await expect(mod.run([new File(["not a pdf"], "x.pdf")], { pages: [] })).rejects.toThrow("PDF_INVALID");
});

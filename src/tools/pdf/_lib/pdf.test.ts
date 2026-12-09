import { PDFDocument } from "pdf-lib";
import { expect, it } from "vitest";
import { loadPdf } from "./pdf";

it("refuses encrypted PDFs instead of writing broken pages", async () => {
  const doc = await PDFDocument.create();
  doc.addPage();
  doc.context.trailerInfo.Encrypt = doc.context.obj({ Filter: "Standard" });
  const bytes = await doc.save();
  await expect(loadPdf(new Blob([bytes as BlobPart]))).rejects.toThrow("PDF_ENCRYPTED");
});

it("flags files that are not PDFs", async () => {
  await expect(loadPdf(new Blob(["hello"]))).rejects.toThrow("PDF_INVALID");
});

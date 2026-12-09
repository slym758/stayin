import { PDFDocument } from "pdf-lib";

/** Error codes shown to the user through the dictionary's `errors` table. */
export const PDF_ENCRYPTED = "PDF_ENCRYPTED";
export const PDF_INVALID = "PDF_INVALID";

export async function loadPdf(file: Blob) {
  let doc: PDFDocument;
  try {
    doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  } catch {
    throw new Error(PDF_INVALID);
  }
  // pdf-lib cannot decrypt; going on would write unreadable pages.
  if (doc.isEncrypted) throw new Error(PDF_ENCRYPTED);
  return doc;
}

export async function pdfFile(doc: PDFDocument, name: string): Promise<File> {
  const bytes = await doc.save({ useObjectStreams: true });
  return new File([bytes as BlobPart], name, { type: "application/pdf" });
}

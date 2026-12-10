import { PDFDocument } from "pdf-lib";

/** Error codes shown to the user through the dictionary's `errors` table. */
export const PDF_ENCRYPTED = "PDF_ENCRYPTED";
export const PDF_INVALID = "PDF_INVALID";

export async function loadPdf(file: Blob, opts: { updateMetadata?: boolean } = {}) {
  let doc: PDFDocument;
  try {
    doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true, ...opts });
  } catch {
    throw new Error(PDF_INVALID);
  }
  // pdf-lib cannot decrypt; going on would write unreadable pages.
  if (doc.isEncrypted) throw new Error(PDF_ENCRYPTED);
  return doc;
}

export async function pdfFile(doc: PDFDocument, name: string, opts: { updateMetadata?: boolean } = {}): Promise<File> {
  const bytes = await doc.save({ useObjectStreams: true, ...opts });
  return new File([bytes as BlobPart], name, { type: "application/pdf" });
}

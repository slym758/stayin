import { PDFDocument } from "pdf-lib";

export async function loadPdf(file: File) {
  return PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
}

export async function pdfFile(doc: PDFDocument, name: string): Promise<File> {
  const bytes = await doc.save();
  return new File([bytes as BlobPart], name, { type: "application/pdf" });
}

import { PDFArray, PDFDict, PDFDocument, PDFName, PDFRawStream } from "pdf-lib";
import { readMeta, SHEETS, type Meta } from "../_lib/ops";

export interface PdfInfo {
  version: string;
  pages: number;
  sizes: { label: string; count: number }[];
  rotated: number;
  encrypted: boolean;
  formFields: number;
  outline: boolean;
  attachments: number;
  images: number;
  fonts: string[];
  meta: Meta;
}

const PT_MM = 25.4 / 72;

/** "A4 dikey" style name for a page size in points, or "210 × 297 mm". */
export function sizeLabel(w: number, h: number): string {
  const mm = `${Math.round(w * PT_MM)} × ${Math.round(h * PT_MM)} mm`;
  for (const [name, [a, b]] of Object.entries(SHEETS)) {
    if (Math.abs(w - a) < 3 && Math.abs(h - b) < 3) return `${name} · ${mm}`;
    if (Math.abs(w - b) < 3 && Math.abs(h - a) < 3) return `${name} ↔ · ${mm}`;
  }
  return mm;
}

export async function inspectPdf(bytes: Uint8Array): Promise<PdfInfo> {
  const head = new TextDecoder("latin1").decode(bytes.slice(0, 16));
  const version = /%PDF-(\d\.\d)/.exec(head)?.[1] ?? "?";
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
  const pages = doc.getPages();
  const sizes = new Map<string, number>();
  let rotated = 0;
  for (const p of pages) {
    const { width, height } = p.getSize();
    const k = sizeLabel(width, height);
    sizes.set(k, (sizes.get(k) ?? 0) + 1);
    if (p.getRotation().angle % 360) rotated++;
  }
  const fonts = new Set<string>();
  let images = 0;
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    const dict = obj instanceof PDFRawStream ? obj.dict : obj instanceof PDFDict ? obj : null;
    if (!dict) continue;
    const type = dict.get(PDFName.of("Type"))?.toString();
    const sub = dict.get(PDFName.of("Subtype"))?.toString();
    // CID descendants repeat their Type0 parent's name
    if (type === "/Font" && sub !== "/CIDFontType0" && sub !== "/CIDFontType2") {
      const base = dict.get(PDFName.of("BaseFont"))?.toString();
      if (base) fonts.add(base.replace(/^\//, "").replace(/^[A-Z]{6}\+/, ""));
    }
    if (sub === "/Image" && obj instanceof PDFRawStream) images++;
  }
  let formFields = 0;
  try { formFields = doc.getForm().getFields().length; } catch { /* malformed AcroForm */ }
  const names = doc.catalog.lookupMaybe(PDFName.of("Names"), PDFDict);
  const ef = names?.lookupMaybe(PDFName.of("EmbeddedFiles"), PDFDict);
  // flat name trees only; [name, spec, name, spec…]
  const efNames = ef?.lookupMaybe(PDFName.of("Names"), PDFArray);
  return {
    version,
    pages: pages.length,
    sizes: [...sizes].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count),
    rotated,
    encrypted: doc.isEncrypted,
    formFields,
    outline: doc.catalog.has(PDFName.of("Outlines")),
    attachments: efNames ? efNames.size() / 2 : ef ? 1 : 0,
    images,
    fonts: [...fonts].sort(),
    meta: readMeta(doc),
  };
}

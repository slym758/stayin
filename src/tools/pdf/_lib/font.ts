import fontkit from "@pdf-lib/fontkit";
import type { PDFDocument, PDFFont } from "pdf-lib";

const cache = new Map<string, Promise<ArrayBuffer>>();

/**
 * Liberation Sans (SIL OFL, shipped with pdf.js) covers Turkish and most
 * Latin scripts, unlike the built-in Helvetica. Only used glyphs are embedded.
 */
export async function embedUnicodeFont(doc: PDFDocument, bold = false): Promise<PDFFont> {
  const url = `/vendor/pdfjs/standard_fonts/LiberationSans-${bold ? "Bold" : "Regular"}.ttf`;
  if (!cache.has(url)) {
    cache.set(url, fetch(new URL(url, self.location.origin)).then((r) => {
      if (!r.ok) throw new Error("FONT_LOAD");
      return r.arrayBuffer();
    }));
  }
  let bytes: ArrayBuffer;
  try {
    bytes = await cache.get(url)!;
  } catch {
    cache.delete(url);
    throw new Error("FONT_LOAD");
  }
  doc.registerFontkit(fontkit);
  return doc.embedFont(bytes, { subset: true });
}

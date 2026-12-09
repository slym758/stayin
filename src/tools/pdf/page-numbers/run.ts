import { degrees, rgb } from "pdf-lib";
import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { embedUnicodeFont } from "../_lib/font";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { pageLabel, placeText, type Position } from "../_lib/place";

export interface PageNumberOptions {
  position: Position;
  template: string;
  start: number;
  size: number;
  skipFirst: boolean;
}

export default defineRun<PageNumberOptions>({
  defaults: { position: "bottom-center", template: "{n} / {total}", start: 1, size: 10, skipFirst: false },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [k, file] of files.entries()) {
      const doc = await loadPdf(file);
      const font = await embedUnicodeFont(doc);
      const pages = doc.getPages();
      const numbered = o.skipFirst ? pages.length - 1 : pages.length;
      pages.forEach((page, i) => {
        if (o.skipFirst && i === 0) return;
        const n = o.start + i - (o.skipFirst ? 1 : 0);
        const text = pageLabel(o.template, n, o.start + numbered - 1);
        // Work in the page's visible frame, so rotated pages get numbers the right way up.
        const { width, height } = page.getSize();
        const angle = ((page.getRotation().angle % 360) + 360) % 360;
        const [vw, vh] = angle === 90 || angle === 270 ? [height, width] : [width, height];
        const w = font.widthOfTextAtSize(text, o.size);
        const { x, y } = placeText(o.position, vw, vh, w, o.size, Math.max(18, o.size * 2.2));
        const map = { 0: [x, y], 90: [width - y, x], 180: [width - x, height - y], 270: [y, height - x] }[angle as 0 | 90 | 180 | 270] ?? [x, y];
        page.drawText(text, { x: map[0], y: map[1], size: o.size, font, color: rgb(0.1, 0.1, 0.1), rotate: degrees(angle) });
      });
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", "-numbered")));
      ctx?.onProgress?.((k + 1) / files.length);
    }
    return out;
  },
});

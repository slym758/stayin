import { degrees, rgb } from "pdf-lib";
import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { embedUnicodeFont } from "../_lib/font";
import { loadPdf, pdfFile } from "../_lib/pdf";

export interface WatermarkOptions {
  text: string;
  color: string;
  opacity: number;
  angle: number;
  /** Text height as a share of the page diagonal. */
  scale: number;
  tiled: boolean;
}

export function hexToRgb(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  const n = m ? parseInt(m[1], 16) : 0xb3261e;
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

export default defineRun<WatermarkOptions>({
  defaults: { text: "GİZLİ", color: "#b3261e", opacity: 0.18, angle: 35, scale: 0.08, tiled: false },
  async run(files, o, ctx) {
    const out: File[] = [];
    const text = o.text.trim() || " ";
    for (const [k, file] of files.entries()) {
      const doc = await loadPdf(file);
      const font = await embedUnicodeFont(doc, true);
      for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const diag = Math.hypot(width, height);
        let size = diag * (o.tiled ? o.scale * 0.5 : o.scale);
        // Keep one centred stamp inside the page.
        const fit = (diag * 0.85) / font.widthOfTextAtSize(text, 1);
        if (!o.tiled) size = Math.min(size, fit);
        const w = font.widthOfTextAtSize(text, size);
        const rad = (o.angle * Math.PI) / 180;
        const draw = (cx: number, cy: number) =>
          page.drawText(text, {
            // Rotate around the text's centre: start point is the centre minus half the rotated box.
            x: cx - (w / 2) * Math.cos(rad) + (size / 3) * Math.sin(rad),
            y: cy - (w / 2) * Math.sin(rad) - (size / 3) * Math.cos(rad),
            size,
            font,
            color: hexToRgb(o.color),
            opacity: o.opacity,
            rotate: degrees(o.angle),
          });
        if (!o.tiled) draw(width / 2, height / 2);
        else {
          const stepX = w * Math.abs(Math.cos(rad)) + size * 3;
          const stepY = size * 5;
          // Brick pattern: every other row shifts half a step; overscan so rotated rows reach the corners.
          for (let row = 0, y = -height * 0.5; y < height * 1.5; row++, y += stepY)
            for (let x = -width * 0.5; x < width * 1.5; x += stepX) draw(x + (row % 2) * stepX * 0.5, y);
        }
      }
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", "-watermark")));
      ctx?.onProgress?.((k + 1) / files.length);
    }
    return out;
  },
});

import { PDFDocument } from "pdf-lib";
import { defineRun } from "@/core/define";
import { pdfFile } from "../_lib/pdf";

const A4 = { w: 595.28, h: 841.89 };
const MARGIN = 28;

export type PageSize = "fit" | "a4";

/** Scale (w,h) to fit inside the box, never enlarging. */
export function fitInto(w: number, h: number, boxW: number, boxH: number) {
  const s = Math.min(1, boxW / w, boxH / h);
  return { w: w * s, h: h * s };
}

async function asPngBytes(file: File): Promise<Uint8Array> {
  const bitmap = await createImageBitmap(file);
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0);
  bitmap.close();
  return new Uint8Array(await (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer());
}

export default defineRun<{ size: PageSize }>({
  defaults: { size: "fit" },
  async run(files, { size }, ctx) {
    const doc = await PDFDocument.create();
    for (const [i, file] of files.entries()) {
      const image =
        file.type === "image/jpeg"
          ? await doc.embedJpg(await file.arrayBuffer())
          : await doc.embedPng(file.type === "image/png" ? await file.arrayBuffer() : await asPngBytes(file));
      if (size === "fit") {
        doc.addPage([image.width, image.height]).drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
      } else {
        const landscape = image.width > image.height;
        const pw = landscape ? A4.h : A4.w;
        const ph = landscape ? A4.w : A4.h;
        const { w, h } = fitInto(image.width, image.height, pw - 2 * MARGIN, ph - 2 * MARGIN);
        doc.addPage([pw, ph]).drawImage(image, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
      }
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return [await pdfFile(doc, files.length === 1 ? files[0].name.replace(/\.[^.]+$/, ".pdf") : "images.pdf")];
  },
});

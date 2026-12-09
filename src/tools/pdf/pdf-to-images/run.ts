import { defineRun } from "@/core/define";
import { canvasToBlob, openPdf, renderPage } from "../_lib/render";
import { parseRanges } from "../_lib/ranges";

/** Browsers cap canvas size; stay well inside it for huge pages. */
const MAX_SIDE = 8000;

export default defineRun<{ format: "image/jpeg" | "image/png"; dpi: number; pages: string }>({
  defaults: { format: "image/jpeg", dpi: 150, pages: "" },
  async run(files, { format, dpi, pages }, ctx) {
    const out: File[] = [];
    for (const file of files) {
      const doc = await openPdf(file);
      try {
        const list = pages.trim() ? parseRanges(pages, doc.numPages).flat() : Array.from({ length: doc.numPages }, (_, i) => i);
        const base = file.name.replace(/\.pdf$/i, "");
        const ext = format === "image/png" ? "png" : "jpg";
        for (const [k, i] of list.entries()) {
          const page = await doc.getPage(i + 1);
          const { width, height } = page.getViewport({ scale: 1 });
          const scale = Math.min(dpi / 72, MAX_SIDE / Math.max(width, height));
          const canvas = await renderPage(doc, i + 1, scale, "print");
          const blob = await canvasToBlob(canvas, format, 0.9);
          const num = String(i + 1).padStart(String(doc.numPages).length, "0");
          out.push(new File([blob], `${base}-${num}.${ext}`, { type: format }));
          canvas.width = canvas.height = 0;
          ctx?.onProgress?.((k + 1) / list.length);
        }
      } finally {
        await doc.loadingTask.destroy();
      }
    }
    return out;
  },
});

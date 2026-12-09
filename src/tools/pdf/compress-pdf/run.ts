import { PDFDocument } from "pdf-lib";
import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";

export type Mode = "lossless" | "strong";

export default defineRun<{ mode: Mode; dpi: number; quality: number }>({
  defaults: { mode: "strong", dpi: 110, quality: 0.6 },
  async run(files, { mode, dpi, quality }, ctx) {
    const out: File[] = [];
    for (const [k, file] of files.entries()) {
      const name = renameFor(file.name, "application/pdf", "-min");
      if (mode === "lossless") {
        out.push(await pdfFile(await loadPdf(file), name));
        ctx?.onProgress?.((k + 1) / files.length);
        continue;
      }
      const { openPdf, renderPage, canvasToBlob } = await import("../_lib/render");
      const src = await openPdf(file);
      try {
        const doc = await PDFDocument.create();
        for (let n = 1; n <= src.numPages; n++) {
          const page = await src.getPage(n);
          const vp = page.getViewport({ scale: 1 });
          const canvas = await renderPage(src, n, dpi / 72, "print");
          const jpg = await doc.embedJpg(await (await canvasToBlob(canvas, "image/jpeg", quality)).arrayBuffer());
          // Keep the page's printed size; only the pixels behind it get fewer.
          doc.addPage([vp.width, vp.height]).drawImage(jpg, { x: 0, y: 0, width: vp.width, height: vp.height });
          canvas.width = canvas.height = 0;
          ctx?.onProgress?.((k + n / src.numPages) / files.length);
        }
        out.push(await pdfFile(doc, name));
      } finally {
        await src.loadingTask.destroy();
      }
    }
    return out;
  },
});

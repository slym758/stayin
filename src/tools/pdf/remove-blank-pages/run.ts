import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { copyPages } from "../_lib/ops";
import { openPdf, renderPage } from "../_lib/render";
import { inkRatio } from "./blank";

/** sensitivity: a page counts as blank when less than this per-mille of it has ink. */
export type Opts = { sensitivity: number };

export default defineRun<Opts>({
  defaults: { sensitivity: 2 },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [fi, file] of files.entries()) {
      const src = await loadPdf(file);
      const view = await openPdf(file);
      const keep: number[] = [];
      try {
        for (let p = 1; p <= view.numPages; p++) {
          const canvas = await renderPage(view, p, 0.4, "print");
          const g = canvas.getContext("2d")!;
          const ratio = inkRatio(g.getImageData(0, 0, canvas.width, canvas.height).data);
          if (ratio * 1000 >= o.sensitivity) keep.push(p - 1);
          ctx?.onProgress?.((fi + p / view.numPages) / files.length);
        }
      } finally {
        await view.cleanup();
      }
      if (!keep.length) throw new Error("PDF_ALL_PAGES");
      out.push(await pdfFile(await copyPages(src, keep), renameFor(file.name, "application/pdf", `-no-blank`)));
    }
    return out;
  },
});

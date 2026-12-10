import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { cropPages } from "../_lib/ops";

export type Opts = { top: number; right: number; bottom: number; left: number; ranges: string };

export default defineRun<Opts>({
  defaults: { top: 10, right: 10, bottom: 10, left: 10, ranges: "" },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await cropPages(src, [o.top, o.right, o.bottom, o.left], o.ranges);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-cropped`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

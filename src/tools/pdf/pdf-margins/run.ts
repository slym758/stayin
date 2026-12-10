import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { addMargins } from "../_lib/ops";

export type Opts = { top: number; right: number; bottom: number; left: number };

export default defineRun<Opts>({
  defaults: { top: 15, right: 15, bottom: 15, left: 15 },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await addMargins(src, [o.top, o.right, o.bottom, o.left]);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-margins`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

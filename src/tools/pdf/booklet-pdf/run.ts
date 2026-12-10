import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { booklet, type Sheet } from "../_lib/ops";

export type Opts = { sheet: Sheet };

export default defineRun<Opts>({
  defaults: { sheet: "A4" as Sheet },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await booklet(src, o.sheet);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-booklet`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

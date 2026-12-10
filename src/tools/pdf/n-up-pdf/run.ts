import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { nUp, type Sheet } from "../_lib/ops";

export type Opts = { n: number; sheet: Sheet; border: boolean };

export default defineRun<Opts>({
  defaults: { n: 2, sheet: "A4" as Sheet, border: true },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await nUp(src, o.n, o.sheet, o.border);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-${o.n}up`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { deletePages } from "../_lib/ops";

export type Opts = { ranges: string };

export default defineRun<Opts>({
  defaults: { ranges: "1" },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await deletePages(src, o.ranges);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-trimmed`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

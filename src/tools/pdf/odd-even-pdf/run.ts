import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { oddEven } from "../_lib/ops";

export type Opts = { which: "odd" | "even" };

export default defineRun<Opts>({
  defaults: { which: "odd" as const },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await oddEven(src, o.which);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-${o.which}`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

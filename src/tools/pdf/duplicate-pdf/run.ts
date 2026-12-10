import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { duplicatePages } from "../_lib/ops";

export type Opts = { times: number; mode: "each" | "whole" };

export default defineRun<Opts>({
  defaults: { times: 2, mode: "each" as const },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await duplicatePages(src, o.times, o.mode);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-copies`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { stripMeta } from "../_lib/ops";

export type Opts = Record<string, never>;

export default defineRun<Opts>({
  defaults: {},
  async run(files, _o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file, { updateMetadata: false });
      const doc = await stripMeta(src);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-clean`), { updateMetadata: false }));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

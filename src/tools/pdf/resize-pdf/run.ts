import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { resizePages, type Sheet } from "../_lib/ops";

export type Opts = { sheet: Sheet; orientation: "auto" | "portrait" | "landscape" };

export default defineRun<Opts>({
  defaults: { sheet: "A4" as Sheet, orientation: "auto" as const },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      const doc = await resizePages(src, o.sheet, o.orientation);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-${o.sheet}`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

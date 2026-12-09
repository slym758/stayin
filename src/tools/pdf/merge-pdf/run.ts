import { PDFDocument } from "pdf-lib";
import { defineRun } from "@/core/define";
import { loadPdf, pdfFile } from "../_lib/pdf";

export default defineRun<Record<string, never>>({
  defaults: {},
  async run(files, _options, ctx) {
    const out = await PDFDocument.create();
    for (const [i, file] of files.entries()) {
      const src = await loadPdf(file);
      for (const page of await out.copyPages(src, src.getPageIndices())) out.addPage(page);
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return [await pdfFile(out, files.length > 1 ? "merged.pdf" : files[0].name)];
  },
});

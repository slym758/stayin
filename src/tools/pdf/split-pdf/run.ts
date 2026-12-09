import { PDFDocument } from "pdf-lib";
import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { parseRanges } from "../_lib/ranges";

export default defineRun<{ ranges: string }>({
  defaults: { ranges: "" },
  async run(files, { ranges }, ctx) {
    const out: File[] = [];
    for (const file of files) {
      const src = await loadPdf(file);
      const groups = parseRanges(ranges, src.getPageCount());
      for (const [i, group] of groups.entries()) {
        const doc = await PDFDocument.create();
        for (const page of await doc.copyPages(src, group)) doc.addPage(page);
        const label = group.length === 1 ? `${group[0] + 1}` : `${group[0] + 1}-${group.at(-1)! + 1}`;
        out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `-p${label}`)));
        ctx?.onProgress?.((i + 1) / groups.length);
      }
    }
    return out;
  },
});

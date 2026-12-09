import { degrees } from "pdf-lib";
import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";
import { parseRanges } from "../_lib/ranges";

export default defineRun<{ angle: 90 | 180 | 270; pages: string }>({
  defaults: { angle: 90, pages: "" },
  async run(files, { angle, pages }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const doc = await loadPdf(file);
      const all = doc.getPages();
      const targets = pages.trim() ? parseRanges(pages, all.length).flat() : all.map((_, n) => n);
      for (const n of targets) {
        const page = all[n];
        page.setRotation(degrees((page.getRotation().angle + angle) % 360));
      }
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", "-rotated")));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

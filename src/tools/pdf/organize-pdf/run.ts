import { PDFDocument, degrees } from "pdf-lib";
import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { loadPdf, pdfFile } from "../_lib/pdf";

/** One output page: which source page (0-based) and how much extra rotation. */
export interface PagePlan { index: number; rotate: number }

export function applyPlan(count: number, plan: PagePlan[]): PagePlan[] {
  const valid = plan.filter((p) => p.index >= 0 && p.index < count);
  return valid.length ? valid : Array.from({ length: count }, (_, index) => ({ index, rotate: 0 }));
}

export default defineRun<{ pages: PagePlan[] }>({
  defaults: { pages: [] },
  async run(files, { pages }) {
    const out: File[] = [];
    for (const file of files) {
      const src = await loadPdf(file);
      const plan = applyPlan(src.getPageCount(), pages);
      const doc = await PDFDocument.create();
      const copied = await doc.copyPages(src, plan.map((p) => p.index));
      copied.forEach((page, i) => {
        const extra = plan[i].rotate;
        if (extra) page.setRotation(degrees((((page.getRotation().angle + extra) % 360) + 360) % 360));
        doc.addPage(page);
      });
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", "-edited")));
    }
    return out;
  },
});

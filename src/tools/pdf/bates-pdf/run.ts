import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { embedUnicodeFont } from "../_lib/font";
import { batesLabel, stampPages, type Stamp } from "../_lib/ops";
import { loadPdf, pdfFile } from "../_lib/pdf";

export type Opts = { prefix: string; suffix: string; start: number; digits: number; position: Stamp["position"]; size: number };

/** Numbering continues across files, in the order given, as for a document production. */
export default defineRun<Opts>({
  defaults: { prefix: "DOC-", suffix: "", start: 1, digits: 6, position: "bottom-right", size: 9 },
  async run(files, o, ctx) {
    const out: File[] = [];
    let n = o.start;
    for (const [i, file] of files.entries()) {
      const doc = await loadPdf(file);
      const font = await embedUnicodeFont(doc);
      const first = n;
      stampPages(doc, font, [{ text: "x", position: o.position, size: o.size }], (p) => () => batesLabel(o.prefix, first + p, o.digits, o.suffix));
      n += doc.getPageCount();
      const range = `${batesLabel(o.prefix, first, o.digits, o.suffix)}-${batesLabel(o.prefix, n - 1, o.digits, o.suffix)}`.replace(/[^\w.-]+/g, "_");
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", `_${range}`)));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

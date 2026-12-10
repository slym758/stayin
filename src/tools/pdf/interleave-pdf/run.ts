import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { interleave } from "../_lib/ops";
import { loadPdf, pdfFile } from "../_lib/pdf";

export type Opts = { reverseBacks: boolean };

export default defineRun<Opts>({
  defaults: { reverseBacks: true },
  async run(files, o) {
    if (files.length !== 2) throw new Error("PDF_TWO_FILES");
    const [a, b] = await Promise.all(files.map((f) => loadPdf(f)));
    return [await pdfFile(await interleave(a, b, o.reverseBacks), renameFor(files[0].name, "application/pdf", "-duplex"))];
  },
});

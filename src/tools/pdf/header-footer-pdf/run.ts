import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { embedUnicodeFont } from "../_lib/font";
import { fillTokens, stampPages, type Stamp } from "../_lib/ops";
import { loadPdf, pdfFile } from "../_lib/pdf";

export type Opts = { tl: string; tc: string; tr: string; bl: string; bc: string; br: string; size: number; skipFirst: boolean; date: string };

const POS: [keyof Opts, Stamp["position"]][] = [["tl", "top-left"], ["tc", "top-center"], ["tr", "top-right"], ["bl", "bottom-left"], ["bc", "bottom-center"], ["br", "bottom-right"]];

export default defineRun<Opts>({
  defaults: { tl: "{file}", tc: "", tr: "{date}", bl: "", bc: "", br: "{n} / {total}", size: 9, skipFirst: false, date: "" },
  async run(files, o, ctx) {
    const out: File[] = [];
    const date = o.date || new Date().toLocaleDateString("tr-TR");
    for (const [i, file] of files.entries()) {
      const doc = await loadPdf(file);
      const font = await embedUnicodeFont(doc);
      const stamps = POS.map(([k, position]) => ({ text: String(o[k]), position, size: o.size })).filter((s) => s.text.trim());
      const name = file.name.replace(/\.pdf$/i, "");
      stampPages(doc, font, stamps, (p, total) => (s) => fillTokens(s, p + 1, total, date, name), o.skipFirst ? new Set([0]) : undefined);
      out.push(await pdfFile(doc, renameFor(file.name, "application/pdf", "-stamped")));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "sentence-per-line",
  category: "text",
  icon: "txSent",
  slug: {
    tr: "her-cumle-yeni-satira",
    en: "sentence-per-line"
  },
  name: {
    tr: "Her cümleyi ayrı satıra al",
    en: "One sentence per line"
  },
  summary: {
    tr: "Paragrafı cümlelere böl",
    en: "Split a paragraph into sentences"
  },
  keywords: {
    tr: [
      "cümlelere ayır",
      "cümle böl",
      "her cümle alt satır"
    ],
    en: [
      "split sentences",
      "sentence per line",
      "sentence splitter"
    ]
  },
  howItWorks: {
    tr: "Metin cümlelere bölünür ve her cümle ayrı satıra yazılır. Tarayıcının dil kurallarıyla çalışır; \"3.5\" gibi ondalıklar bölünmez. Çeviri, altyazı ve metin düzenleme için.",
    en: "Text is split into sentences, one per line, using the browser's language rules, so decimals like \"3.5\" stay intact. For translation, subtitles and editing."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

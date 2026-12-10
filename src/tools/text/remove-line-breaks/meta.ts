import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-line-breaks",
  category: "text",
  icon: "txBreaks",
  slug: {
    tr: "satir-sonlarini-kaldir",
    en: "remove-line-breaks"
  },
  name: {
    tr: "Satır sonlarını kaldır",
    en: "Remove line breaks"
  },
  summary: {
    tr: "PDF'ten kopyalanan kırık satırları düzelt",
    en: "Fix broken lines copied from a PDF"
  },
  keywords: {
    tr: [
      "satır sonu kaldır",
      "pdf metni düzelt",
      "satırları birleştir paragraf"
    ],
    en: [
      "remove line breaks",
      "fix pdf copy paste",
      "unwrap text"
    ]
  },
  howItWorks: {
    tr: "PDF ya da e-postadan kopyalanan, satır satır bölünmüş metin tek akışa getirilir. Boş satırla ayrılmış paragraflar korunur; satır sonunda tireyle bölünmüş kelimeler (oku-\\nması) birleştirilir.",
    en: "Text copied from a PDF or email that is broken into short lines becomes flowing text again. Paragraphs separated by blank lines stay, and words split by a hyphen at the line end are rejoined."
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

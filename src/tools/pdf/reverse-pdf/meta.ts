import { defineTool } from "@/core/define";

export default defineTool({
  id: "reverse-pdf",
  category: "pdf",
  icon: "pdfReverse",
  slug: {
    tr: "pdf-ters-cevir",
    en: "reverse-pdf"
  },
  name: {
    tr: "PDF sayfa sırasını ters çevir",
    en: "Reverse PDF page order"
  },
  summary: {
    tr: "Son sayfa başa gelsin; tersten taranmış belgeler için",
    en: "Last page first; for documents scanned back to front"
  },
  keywords: {
    tr: [
      "pdf sıralama ters",
      "pdf sayfaları tersine",
      "tersten tarama"
    ],
    en: [
      "reverse pdf pages",
      "flip pdf order",
      "pdf backwards"
    ]
  },
  howItWorks: {
    tr: "Dosyayı bırak; sayfalar sondan başa yeniden dizilir. Tarayıcıdan ters sırayla çıkan ya da yanlış yönde birleştirilen belgeleri düzeltmek için. Birden çok dosya verirsen her biri ayrı ayrı çevrilir.",
    en: "Drop a file and its pages are rearranged from last to first. Fixes documents that came out of a scanner in reverse or were merged the wrong way. Several files are each reversed on their own."
  },
  io: {
    accepts: [
      "application/pdf"
    ],
    produces: [
      "application/pdf"
    ],
    multiple: true
  },
  chainable: true
});

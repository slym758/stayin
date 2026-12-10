import { defineTool } from "@/core/define";

export default defineTool({
  id: "duplicate-pdf",
  category: "pdf",
  icon: "pdfDuplicate",
  slug: {
    tr: "pdf-sayfa-cogalt",
    en: "duplicate-pdf-pages"
  },
  name: {
    tr: "PDF sayfalarını çoğalt",
    en: "Duplicate PDF pages"
  },
  summary: {
    tr: "Her sayfayı ya da bütün belgeyi istediğin kadar kopyala",
    en: "Repeat each page or the whole document as many times as you need"
  },
  keywords: {
    tr: [
      "pdf kopyala",
      "pdf sayfa tekrar",
      "baskı için çoğalt"
    ],
    en: [
      "duplicate pdf",
      "repeat pdf pages",
      "copy pdf pages"
    ]
  },
  howItWorks: {
    tr: "Kopya sayısını ve sırayı seç: her sayfa art arda (1,1,2,2) ya da bütün belge tekrar tekrar (1,2,1,2). Etiket, bilet ya da form gibi aynı sayfadan çok adet basılacak işler için.",
    en: "Choose how many copies and the order: each page in turn (1,1,2,2) or the whole document repeated (1,2,1,2). Handy for labels, tickets or forms printed many times."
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

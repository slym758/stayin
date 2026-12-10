import { defineTool } from "@/core/define";

export default defineTool({
  id: "booklet-pdf",
  category: "pdf",
  icon: "pdfBooklet",
  slug: {
    tr: "pdf-kitapcik",
    en: "pdf-booklet"
  },
  name: {
    tr: "PDF'ten kitapçık yap",
    en: "Make a PDF booklet"
  },
  summary: {
    tr: "Ortadan katlanıp zımbalanacak kitapçık için sayfaları diz",
    en: "Arrange pages for a folded, stapled booklet"
  },
  keywords: {
    tr: [
      "kitapçık baskı",
      "broşür yazdır",
      "dergi düzeni"
    ],
    en: [
      "booklet printing",
      "saddle stitch pdf",
      "print as booklet"
    ]
  },
  howItWorks: {
    tr: "Sayfalar ortadan katlanacak kâğıtlara doğru sırayla iki yan yana dizilir; sayfa sayısı 4'ün katı değilse boş sayfa eklenir. Çift taraflı, kısa kenardan çevirerek yazdırıp ortadan katlaman yeter.",
    en: "Pages are placed two per sheet in the order needed for folding in half; blank pages are added if the count is not a multiple of 4. Print double-sided, flipping on the short edge, then fold."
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

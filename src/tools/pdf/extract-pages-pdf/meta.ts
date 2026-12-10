import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-pages-pdf",
  category: "pdf",
  icon: "pdfExtract",
  slug: {
    tr: "pdf-sayfa-cikar",
    en: "extract-pdf-pages"
  },
  name: {
    tr: "PDF'ten sayfa çıkar",
    en: "Extract PDF pages"
  },
  summary: {
    tr: "Seçtiğin sayfaları tek bir yeni PDF'te topla",
    en: "Collect the pages you choose into one new PDF"
  },
  keywords: {
    tr: [
      "pdf sayfa al",
      "pdf'ten sayfa kopyala",
      "belirli sayfaları kaydet"
    ],
    en: [
      "extract pages from pdf",
      "save pdf pages",
      "pdf page extractor"
    ]
  },
  howItWorks: {
    tr: "1-3, 7, 10- gibi aralıklar yaz; seçilen sayfalar sırasıyla tek bir PDF'e kopyalanır. Sayfalar yeniden basılmaz, metin seçilebilir ve kalite aynı kalır. Bölmeden farkı: çıktı her zaman tek dosyadır.",
    en: "Type ranges like 1-3, 7, 10- and the selected pages are copied in order into a single PDF. Pages are not re-rendered, so text stays selectable and quality is unchanged. Unlike splitting, the result is always one file."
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

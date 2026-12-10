import { defineTool } from "@/core/define";

export default defineTool({
  id: "odd-even-pdf",
  category: "pdf",
  icon: "pdfOddEven",
  slug: {
    tr: "pdf-tek-cift-sayfa",
    en: "pdf-odd-even-pages"
  },
  name: {
    tr: "PDF tek/çift sayfaları ayır",
    en: "Split odd and even PDF pages"
  },
  summary: {
    tr: "Yalnız tek ya da yalnız çift sayfaları al",
    en: "Keep only the odd or only the even pages"
  },
  keywords: {
    tr: [
      "tek sayfalar",
      "çift sayfalar",
      "elle çift taraflı baskı"
    ],
    en: [
      "odd pages",
      "even pages",
      "manual duplex printing"
    ]
  },
  howItWorks: {
    tr: "Tek (1, 3, 5…) ya da çift (2, 4, 6…) sayfaları seç; yalnız onlar yeni bir PDF'e alınır. Çift taraflı baskı desteklemeyen yazıcılarda önce tekleri, sonra kâğıdı çevirip çiftleri basmak için.",
    en: "Choose odd (1, 3, 5…) or even (2, 4, 6…) pages and only those go into a new PDF. Useful for printers without duplex: print the odd pages, flip the stack, then print the even ones."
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

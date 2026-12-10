import { defineTool } from "@/core/define";

export default defineTool({
  id: "pdf-margins",
  category: "pdf",
  icon: "pdfMargins",
  slug: {
    tr: "pdf-kenar-boslugu-ekle",
    en: "add-pdf-margins"
  },
  name: {
    tr: "PDF'e kenar boşluğu ekle",
    en: "Add margins to a PDF"
  },
  summary: {
    tr: "Ciltleme ya da not için sayfaların çevresine boşluk koy",
    en: "Add space around pages for binding or notes"
  },
  keywords: {
    tr: [
      "pdf kenar boşluğu",
      "cilt payı",
      "not alanı ekle"
    ],
    en: [
      "add margin to pdf",
      "pdf binding margin",
      "pdf padding"
    ]
  },
  howItWorks: {
    tr: "Her kenar için milimetre seç; sayfalar küçültülmeden çevrelerine beyaz alan eklenir. Delikli dosyaya takmak, ciltlemek ya da kenara not almak için.",
    en: "Choose millimetres for each edge and white space is added around the pages without shrinking them. For hole-punching, binding or writing notes in the margin."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "interleave-pdf",
  category: "pdf",
  icon: "pdfInterleave",
  slug: {
    tr: "pdf-on-arka-birlestir",
    en: "interleave-pdf"
  },
  name: {
    tr: "Ön ve arka yüz taramalarını birleştir",
    en: "Interleave front and back scans"
  },
  summary: {
    tr: "İki PDF'in sayfalarını sırayla dizip tek belge yap",
    en: "Weave two PDFs page by page into one document"
  },
  keywords: {
    tr: [
      "çift taraflı tarama birleştir",
      "ön arka yüz pdf",
      "pdf iç içe"
    ],
    en: [
      "interleave pdf",
      "merge duplex scans",
      "combine front and back pages"
    ]
  },
  howItWorks: {
    tr: "Önce ön yüzleri, sonra arka yüzleri içeren iki PDF ver; sayfalar 1. ön, 1. arka, 2. ön… diye dizilir. Tek taraflı tarayıcıyla çift taraflı belge taramak için. Arka yüzler genelde ters sırayla taranır; bunu açıp kapatabilirsin.",
    en: "Give two PDFs, fronts first and backs second, and pages are woven as front 1, back 1, front 2… For scanning double-sided documents on a single-sided scanner. Backs usually come out in reverse order; you can switch that on or off."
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

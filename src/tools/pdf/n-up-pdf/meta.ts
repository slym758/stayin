import { defineTool } from "@/core/define";

export default defineTool({
  id: "n-up-pdf",
  category: "pdf",
  icon: "pdfNup",
  slug: {
    tr: "pdf-sayfa-basina-coklu",
    en: "pdf-n-up"
  },
  name: {
    tr: "Bir kâğıda birden çok sayfa",
    en: "Multiple pages per sheet"
  },
  summary: {
    tr: "2, 4, 6, 8, 9 ya da 16 sayfayı tek kâğıda yerleştir",
    en: "Fit 2, 4, 6, 8, 9 or 16 pages on one sheet"
  },
  keywords: {
    tr: [
      "kâğıt başına sayfa",
      "pdf küçült yazdır",
      "slayt baskı"
    ],
    en: [
      "n-up pdf",
      "pages per sheet",
      "print multiple pages per page"
    ]
  },
  howItWorks: {
    tr: "Kâğıt başına sayfa sayısını ve kâğıt boyunu seç; sayfalar soldan sağa, yukarıdan aşağı küçültülerek dizilir. Kâğıt yönü sayfalara en iyi uyacak şekilde kendiliğinden seçilir. Slayt notları ya da kâğıt tasarrufu için.",
    en: "Pick pages per sheet and the paper size; pages are scaled down and laid out left to right, top to bottom. The sheet orientation that fits best is chosen automatically. Good for slide handouts or saving paper."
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

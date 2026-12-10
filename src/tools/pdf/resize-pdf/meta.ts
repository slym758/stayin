import { defineTool } from "@/core/define";

export default defineTool({
  id: "resize-pdf",
  category: "pdf",
  icon: "pdfResize",
  slug: {
    tr: "pdf-boyut-degistir",
    en: "resize-pdf-pages"
  },
  name: {
    tr: "PDF sayfa boyutunu değiştir",
    en: "Resize PDF pages"
  },
  summary: {
    tr: "Bütün sayfaları A4, A3, A5, Letter ya da Legal'e sığdır",
    en: "Fit every page to A4, A3, A5, Letter or Legal"
  },
  keywords: {
    tr: [
      "pdf a4'e çevir",
      "pdf kâğıt boyutu",
      "letter'dan a4'e"
    ],
    en: [
      "resize pdf to a4",
      "change pdf page size",
      "letter to a4"
    ]
  },
  howItWorks: {
    tr: "Hedef kâğıdı seç; her sayfa oranı bozulmadan ortalanarak yeni boyuta sığdırılır. Yön sayfaya göre ya da elle seçilir. Karışık boyutlu taramaları ya da Amerikan Letter belgelerini A4'e çekmek için.",
    en: "Choose a target paper size and each page is scaled to fit and centred, keeping its proportions. Orientation follows each page or is set by hand. Use it to even out mixed scans or turn Letter documents into A4."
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

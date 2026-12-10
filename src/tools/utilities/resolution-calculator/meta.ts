import { defineTool } from "@/core/define";

export default defineTool({
  id: "resolution-calculator",
  category: "utilities",
  icon: "printer",
  slug: {
    tr: "baski-cozunurlugu-hesapla",
    en: "print-resolution-calculator"
  },
  name: {
    tr: "Baskı boyutu ve çözünürlük",
    en: "Print size & resolution"
  },
  summary: {
    tr: "Bir fotoğrafın kaç cm basılabileceğini ya da gereken pikseli bul",
    en: "How large a photo prints, or how many pixels you need"
  },
  keywords: {
    tr: [
      "baskı boyutu",
      "dpi hesapla",
      "fotoğraf baskı"
    ],
    en: [
      "print size calculator",
      "dpi to cm",
      "pixels for print"
    ]
  },
  howItWorks: {
    tr: "Piksel boyutu ve DPI'dan baskı boyutu (cm ve inç), ya da istediğin baskı boyutu ve DPI'dan gereken piksel ve megapiksel hesaplanır. Fotoğraf baskısı için 300 DPI iyi bir hedeftir.",
    en: "From pixel size and DPI get the print size (cm and inches), or from the print size you want and DPI get the pixels and megapixels needed. 300 DPI is a good target for photo prints."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

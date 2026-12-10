import { defineTool } from "@/core/define";

export default defineTool({
  id: "grid-calculator",
  category: "design",
  icon: "dsGrid",
  slug: {
    tr: "izgara-hesaplayici",
    en: "css-grid-calculator"
  },
  name: {
    tr: "Izgara (grid) hesaplayıcı",
    en: "Grid calculator"
  },
  summary: {
    tr: "Sütun genişliği, boşluk ve CSS grid kodu",
    en: "Column width, gutters and CSS grid code"
  },
  keywords: {
    tr: [
      "sütun ızgarası",
      "12 sütun grid",
      "layout grid"
    ],
    en: [
      "grid calculator",
      "column grid",
      "css grid layout"
    ]
  },
  howItWorks: {
    tr: "Kapsayıcı genişliği, sütun sayısı, sütun arası ve kenar boşluğunu gir; sütun genişliği, içerik alanı ve 2–12 sütunluk alanların genişliği hesaplanır. Izgara önizlenir ve CSS grid kodu verilir.",
    en: "Enter container width, column count, gutter and margin to get the column width, content area and widths of 2–12 column spans. The grid is previewed and CSS grid code is given."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

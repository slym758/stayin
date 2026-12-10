import { defineTool } from "@/core/define";

export default defineTool({
  id: "area-converter",
  category: "utilities",
  icon: "square",
  slug: {
    tr: "alan-cevirici",
    en: "area-converter"
  },
  name: {
    tr: "Alan çevirici",
    en: "Area converter"
  },
  summary: {
    tr: "m², dönüm, hektar, km², fit kare ve akre arasında çevir",
    en: "Convert m², hectares, km², square feet and acres"
  },
  keywords: {
    tr: [
      "dönüm metrekare",
      "hektar",
      "metrekare çevir"
    ],
    en: [
      "square feet to m2",
      "acres to hectares",
      "area converter"
    ]
  },
  howItWorks: {
    tr: "Metrekare, dönüm (1000 m²), hektar, kilometrekare, inç/fit/yarda kare, akre ve mil kare desteklenir. Tapu ve arsa hesaplarında dönüm-metrekare çevirisi için kullanışlıdır. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Square metres, dönüm (1000 m²), hectares, square km, square inches/feet/yards, acres and square miles. Handy for property and land sizes. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

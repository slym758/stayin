import { defineTool } from "@/core/define";

export default defineTool({
  id: "paint-calculator",
  category: "utilities",
  icon: "hmPaint",
  slug: {
    tr: "boya-hesaplama",
    en: "paint-calculator"
  },
  name: {
    tr: "Boya hesaplayıcı",
    en: "Paint calculator"
  },
  summary: {
    tr: "Oda ölçülerinden kaç litre boya gerektiği",
    en: "How many litres of paint a room needs"
  },
  keywords: {
    tr: [
      "kaç litre boya",
      "duvar boyası hesaplama",
      "oda boyama"
    ],
    en: [
      "paint calculator",
      "how much paint",
      "wall paint estimate"
    ]
  },
  howItWorks: {
    tr: "Odanın uzunluğunu, genişliğini, tavan yüksekliğini, kapı ve pencere sayısını, kat sayısını ve boyanın verimini gir; boyanacak alan, gereken litre ve kaç kutu ya da kova alman gerektiği hesaplanır. Tavan istenirse eklenir.",
    en: "Enter room length, width, ceiling height, doors, windows, coats and the paint's coverage to get the area, litres needed and how many tins or buckets to buy. The ceiling can be included."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

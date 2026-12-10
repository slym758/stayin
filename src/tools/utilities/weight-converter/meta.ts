import { defineTool } from "@/core/define";

export default defineTool({
  id: "weight-converter",
  category: "utilities",
  icon: "weight",
  slug: {
    tr: "agirlik-cevirici",
    en: "weight-converter"
  },
  name: {
    tr: "Ağırlık çevirici",
    en: "Weight converter"
  },
  summary: {
    tr: "kg, g, ton, libre (pound), ons ve stone arasında çevir",
    en: "Convert kg, g, tonnes, pounds, ounces and stone"
  },
  keywords: {
    tr: [
      "kg pound",
      "libre kg",
      "ons gram"
    ],
    en: [
      "kg to lbs",
      "pounds to kg",
      "ounces to grams"
    ]
  },
  howItWorks: {
    tr: "Gram, kilogram, ton, karat, ons, libre, stone, ABD kısa tonu ve altında kullanılan troy ons desteklenir. 1 libre tam olarak 0,45359237 kg'dır. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Grams, kilograms, tonnes, carats, ounces, pounds, stone, US short tons and troy ounces (for gold). One pound is exactly 0.45359237 kg. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

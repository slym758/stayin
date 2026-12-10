import { defineTool } from "@/core/define";

export default defineTool({
  id: "length-converter",
  category: "utilities",
  icon: "ruler",
  slug: {
    tr: "uzunluk-cevirici",
    en: "length-converter"
  },
  name: {
    tr: "Uzunluk çevirici",
    en: "Length converter"
  },
  summary: {
    tr: "cm, m, km, inç, fit, yarda ve mil arasında çevir",
    en: "Convert cm, m, km, inches, feet, yards and miles"
  },
  keywords: {
    tr: [
      "inç cm",
      "fit metre",
      "mil km"
    ],
    en: [
      "inches to cm",
      "feet to meters",
      "miles to km"
    ]
  },
  howItWorks: {
    tr: "Metrik birimler, inç, fit, yarda, mil, deniz mili, tipografi puntosu ve CSS pikseli ile ışık yılına kadar uzunluk birimleri. Bir inç tam olarak 2,54 cm'dir. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Metric units, inches, feet, yards, miles, nautical miles, typographic points and CSS pixels up to light years. One inch is exactly 2.54 cm. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

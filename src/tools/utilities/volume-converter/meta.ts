import { defineTool } from "@/core/define";

export default defineTool({
  id: "volume-converter",
  category: "utilities",
  icon: "beaker",
  slug: {
    tr: "hacim-cevirici",
    en: "volume-converter"
  },
  name: {
    tr: "Hacim çevirici",
    en: "Volume converter"
  },
  summary: {
    tr: "Litre, ml, m³, galon, bardak ve kaşık arasında çevir",
    en: "Convert litres, ml, m³, gallons, cups and spoons"
  },
  keywords: {
    tr: [
      "litre galon",
      "bardak ml",
      "hacim dönüştür"
    ],
    en: [
      "liters to gallons",
      "cups to ml",
      "volume converter"
    ]
  },
  howItWorks: {
    tr: "Mililitre, litre, metreküp, ABD ve İngiliz galonu, pint, quart, sıvı ons, varil ile mutfak ölçüleri (çay kaşığı, yemek kaşığı, su bardağı) desteklenir. Yabancı tarifleri çevirmek için. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Millilitres, litres, cubic metres, US and UK gallons, pints, quarts, fluid ounces, barrels and kitchen measures (teaspoons, tablespoons, cups). Great for converting recipes. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

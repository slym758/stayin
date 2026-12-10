import { defineTool } from "@/core/define";

export default defineTool({
  id: "water-intake",
  category: "utilities",
  icon: "hWater",
  slug: {
    tr: "gunluk-su-ihtiyaci",
    en: "water-intake-calculator"
  },
  name: {
    tr: "Günlük su ihtiyacı",
    en: "Water intake calculator"
  },
  summary: {
    tr: "Kilo ve egzersize göre günde kaç litre su",
    en: "How much water a day for your weight and activity"
  },
  keywords: {
    tr: [
      "günde kaç litre su",
      "su ihtiyacı hesapla",
      "su tüketimi"
    ],
    en: [
      "water intake",
      "how much water per day",
      "hydration calculator"
    ]
  },
  howItWorks: {
    tr: "Kilonu ve günlük egzersiz süreni gir; kilogram başına yaklaşık 33 ml ve her 30 dakikalık egzersiz için 350 ml eklenerek günlük su ihtiyacı litre ve bardak olarak hesaplanır. Sıcak havada fazladan ekleme yapılır.",
    en: "Enter weight and daily exercise; about 33 ml per kilogram plus 350 ml per 30 minutes of exercise gives your daily water in litres and glasses, with extra for hot weather."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

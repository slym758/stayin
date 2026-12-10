import { defineTool } from "@/core/define";

export default defineTool({
  id: "ideal-weight",
  category: "utilities",
  icon: "hIdeal",
  slug: {
    tr: "ideal-kilo-hesapla",
    en: "ideal-weight-calculator"
  },
  name: {
    tr: "İdeal kilo hesaplayıcı",
    en: "Ideal weight calculator"
  },
  summary: {
    tr: "Boy ve cinsiyete göre dört formül ve sağlıklı aralık",
    en: "Four formulas and a healthy range by height and sex"
  },
  keywords: {
    tr: [
      "ideal kilo",
      "boya göre kilo",
      "olmam gereken kilo"
    ],
    en: [
      "ideal weight",
      "ideal body weight",
      "healthy weight for height"
    ]
  },
  howItWorks: {
    tr: "Boyunu ve cinsiyetini seç; Devine, Robinson, Miller ve Hamwi formüllerinin sonuçları, ortalamaları ve BMI 18,5–24,9 aralığına denk gelen sağlıklı kilo aralığı gösterilir.",
    en: "Pick height and sex to see the Devine, Robinson, Miller and Hamwi results, their average, and the weight range for a healthy BMI of 18.5–24.9."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

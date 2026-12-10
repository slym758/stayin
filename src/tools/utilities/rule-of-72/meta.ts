import { defineTool } from "@/core/define";

export default defineTool({
  id: "rule-of-72",
  category: "utilities",
  icon: "timer",
  slug: {
    tr: "72-kurali",
    en: "rule-of-72"
  },
  name: {
    tr: "72 kuralı",
    en: "Rule of 72"
  },
  summary: {
    tr: "Paranın ikiye katlanma süresini hızla tahmin et",
    en: "Quickly estimate how long money takes to double"
  },
  keywords: {
    tr: [
      "72 kuralı",
      "ikiye katlanma",
      "paranın katlanması"
    ],
    en: [
      "rule of 72",
      "doubling time",
      "investment doubling"
    ]
  },
  howItWorks: {
    tr: "72'yi yıllık getiri oranına bölmek, paranın kaç yılda ikiye katlanacağını pratik olarak verir; araç bunu kesin logaritmik sonuçla, üçe katlanma süresiyle ve 70 kuralıyla birlikte gösterir. Enflasyon için kullanırsan fiyatların ikiye katlanma süresini bulursun.",
    en: "Dividing 72 by the annual rate gives a quick estimate of how many years money takes to double; the tool shows it with the exact logarithmic result, the tripling time and the rule of 70. Use an inflation rate to see how long prices take to double."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

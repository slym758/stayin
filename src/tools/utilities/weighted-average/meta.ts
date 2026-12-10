import { defineTool } from "@/core/define";

export default defineTool({
  id: "weighted-average",
  category: "utilities",
  icon: "scaleW",
  slug: {
    tr: "agirlikli-ortalama",
    en: "weighted-average-calculator"
  },
  name: {
    tr: "Ağırlıklı ortalama",
    en: "Weighted average calculator"
  },
  summary: {
    tr: "Not, kredi ya da adede göre ağırlıklı ortalama hesapla",
    en: "Weighted mean by credits, quantity or importance"
  },
  keywords: {
    tr: [
      "ağırlıklı ortalama",
      "not ortalaması",
      "gano hesapla"
    ],
    en: [
      "weighted average",
      "weighted mean",
      "gpa calculator"
    ]
  },
  howItWorks: {
    tr: "Her satıra bir değer ve ağırlığını yaz (ör. ders notu ve kredisi); Σ(değer × ağırlık) / Σağırlık hesaplanır. Basit ortalama da karşılaştırma için gösterilir. Not ortalaması, portföy getirisi ve ortalama maliyet için idealdir.",
    en: "Write a value and its weight on each line (say, a grade and its credits) to get Σ(value × weight) / Σweight, with the simple average for comparison. Ideal for grade averages, portfolio returns and average cost."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

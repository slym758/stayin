import { defineTool } from "@/core/define";

export default defineTool({
  id: "percentage-change",
  category: "utilities",
  icon: "trendingUp",
  slug: {
    tr: "yuzde-degisim-hesapla",
    en: "percentage-change-calculator"
  },
  name: {
    tr: "Yüzde değişim hesaplayıcı",
    en: "Percentage change calculator"
  },
  summary: {
    tr: "İki değer arasındaki artış ya da azalış yüzdesi",
    en: "Percentage increase or decrease between two values"
  },
  keywords: {
    tr: [
      "yüzde değişim",
      "artış oranı",
      "azalış yüzdesi"
    ],
    en: [
      "percentage change",
      "percent increase",
      "percent decrease"
    ]
  },
  howItWorks: {
    tr: "(yeni − eski) / eski × 100 ile değişim yüzdesi, mutlak fark ve oran hesaplanır. Ayrıca iki değerin ortalamasına göre yüzde farkı (simetrik) gösterilir.",
    en: "(new − old) / old × 100 gives the percentage change, along with the absolute difference and ratio. The symmetric percentage difference (against the mean) is shown too."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

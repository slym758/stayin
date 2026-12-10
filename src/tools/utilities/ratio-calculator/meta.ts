import { defineTool } from "@/core/define";

export default defineTool({
  id: "ratio-calculator",
  category: "utilities",
  icon: "scaleW",
  slug: {
    tr: "oran-hesapla",
    en: "ratio-calculator"
  },
  name: {
    tr: "Oran hesaplayıcı",
    en: "Ratio calculator"
  },
  summary: {
    tr: "Oranı sadeleştir, aynı oranla yeni değeri bul",
    en: "Simplify a ratio and scale it to a new value"
  },
  keywords: {
    tr: [
      "oran sadeleştir",
      "en boy oranı",
      "oran hesaplama"
    ],
    en: [
      "ratio calculator",
      "simplify ratio",
      "scale ratio"
    ]
  },
  howItWorks: {
    tr: "İki değerin oranı sadeleştirilir (1920:1080 = 16:9), ondalık ve yüzde karşılığı gösterilir. Yeni bir A değeri girersen aynı oranı koruyan B bulunur; tarif ölçekleme ve görsel boyutlandırma için.",
    en: "The ratio of two values is simplified (1920:1080 = 16:9) and shown as a decimal and percentages. Enter a new A to find the B that keeps the same ratio, for scaling recipes or images."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

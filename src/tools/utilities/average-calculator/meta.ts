import { defineTool } from "@/core/define";

export default defineTool({
  id: "average-calculator",
  category: "utilities",
  icon: "sigma",
  slug: {
    tr: "ortalama-hesapla",
    en: "average-calculator"
  },
  name: {
    tr: "Ortalama hesaplayıcı",
    en: "Average calculator"
  },
  summary: {
    tr: "Aritmetik ortalama, medyan, mod, geometrik ve harmonik ortalama",
    en: "Mean, median, mode, geometric and harmonic mean"
  },
  keywords: {
    tr: [
      "ortalama hesapla",
      "aritmetik ortalama",
      "medyan"
    ],
    en: [
      "average calculator",
      "mean median mode",
      "calculate average"
    ]
  },
  howItWorks: {
    tr: "Sayıları virgül, boşluk ya da satırlarla ayırarak yapıştır; aritmetik ortalama, medyan, tepe değer, toplam, en küçük-en büyük ile geometrik ve harmonik ortalama hesaplanır. Hesap tablosundan kopyalanan sütunlar doğrudan çalışır.",
    en: "Paste numbers separated by commas, spaces or lines to get the mean, median, mode, sum, min/max and the geometric and harmonic mean. Columns copied from a spreadsheet work as-is."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "statistics-calculator",
  category: "utilities",
  icon: "chartBar",
  slug: {
    tr: "istatistik-hesapla",
    en: "statistics-calculator"
  },
  name: {
    tr: "İstatistik hesaplayıcı",
    en: "Statistics calculator"
  },
  summary: {
    tr: "Standart sapma, varyans, çeyrekler ve daha fazlası",
    en: "Standard deviation, variance, quartiles and more"
  },
  keywords: {
    tr: [
      "standart sapma",
      "varyans",
      "istatistik"
    ],
    en: [
      "standard deviation calculator",
      "variance",
      "descriptive statistics"
    ]
  },
  howItWorks: {
    tr: "Veri setinin betimsel istatistikleri çıkarılır: ortalama, örneklem ve anakütle standart sapması ile varyansı, medyan, Q1/Q3 ve çeyrekler açıklığı, açıklık, mod ve değişim katsayısı. Örneklem formülü n − 1'e böler.",
    en: "Descriptive statistics for your data: mean, sample and population standard deviation and variance, median, Q1/Q3 and IQR, range, mode and coefficient of variation. The sample formula divides by n − 1."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "compound-interest",
  category: "utilities",
  icon: "trendingUp",
  slug: {
    tr: "bilesik-faiz-hesapla",
    en: "compound-interest-calculator"
  },
  name: {
    tr: "Bileşik faiz hesaplayıcı",
    en: "Compound interest calculator"
  },
  summary: {
    tr: "Düzenli eklemelerle birikimin yıllar içinde nasıl büyüdüğünü gör",
    en: "See how savings grow over the years with regular contributions"
  },
  keywords: {
    tr: [
      "bileşik faiz",
      "faiz getirisi",
      "yatırım hesaplama"
    ],
    en: [
      "compound interest",
      "investment calculator",
      "interest growth"
    ]
  },
  howItWorks: {
    tr: "Başlangıç tutarı, aylık ek yatırım, yıllık getiri ve süreyi gir; yıllık, üç aylık, aylık ya da günlük bileşik dönemle son bakiye ve toplam getiri hesaplanır. Yıl yıl tablo, yatırdığın parayla faizin payını ayrı ayrı gösterir.",
    en: "Enter the starting amount, monthly contribution, annual return and term; with yearly, quarterly, monthly or daily compounding you get the final balance and total interest. A year-by-year table separates what you paid in from what interest earned."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

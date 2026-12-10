import { defineTool } from "@/core/define";

export default defineTool({
  id: "roi-calculator",
  category: "business",
  icon: "trendingUp",
  slug: {
    tr: "roi-hesapla",
    en: "roi-calculator"
  },
  name: {
    tr: "ROI (yatırım getirisi) hesaplayıcı",
    en: "ROI calculator"
  },
  summary: {
    tr: "Yatırımın getirisini yüzde ve yıllık olarak hesapla",
    en: "Return on investment as a percentage and annualised"
  },
  keywords: {
    tr: [
      "roi",
      "yatırım getirisi",
      "getiri oranı"
    ],
    en: [
      "roi calculator",
      "return on investment",
      "annualized roi"
    ]
  },
  howItWorks: {
    tr: "ROI = (dönen − maliyet) / maliyet. Süre verirsen farklı uzunluktaki yatırımları karşılaştırmak için yıllıklandırılmış getiri de hesaplanır.",
    en: "ROI = (returned − cost) / cost. Give the duration to also get the annualised return, so investments of different lengths can be compared."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

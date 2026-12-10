import { defineTool } from "@/core/define";

export default defineTool({
  id: "ctr-calculator",
  category: "business",
  icon: "eye",
  slug: {
    tr: "tiklama-orani-hesapla",
    en: "ctr-calculator"
  },
  name: {
    tr: "Tıklama oranı (CTR) hesaplayıcı",
    en: "CTR calculator"
  },
  summary: {
    tr: "Gösterim ve tıklamadan tıklama oranını bul",
    en: "Click-through rate from impressions and clicks"
  },
  keywords: {
    tr: [
      "ctr",
      "tıklama oranı",
      "reklam performansı"
    ],
    en: [
      "ctr calculator",
      "click through rate",
      "ad ctr"
    ]
  },
  howItWorks: {
    tr: "CTR = tıklama / gösterim. Reklamların, e-postaların ve arama sonuçlarının ne kadar ilgi çektiğini karşılaştırmak için kullanılır.",
    en: "CTR = clicks / impressions. Used to compare how engaging ads, emails and search results are."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

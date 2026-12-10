import { defineTool } from "@/core/define";

export default defineTool({
  id: "churn-rate",
  category: "business",
  icon: "bzChurn",
  slug: {
    tr: "musteri-kayip-orani",
    en: "churn-rate-calculator"
  },
  name: {
    tr: "Müşteri kayıp oranı (churn)",
    en: "Churn rate calculator"
  },
  summary: {
    tr: "Kayıp, elde tutma ve net büyüme oranı",
    en: "Churn, retention and net growth"
  },
  keywords: {
    tr: [
      "churn hesapla",
      "abone kaybı",
      "elde tutma oranı"
    ],
    en: [
      "churn rate",
      "retention rate",
      "customer churn"
    ]
  },
  howItWorks: {
    tr: "Dönem başındaki müşteri, kaybedilen ve yeni gelen müşteri sayısını gir; kayıp ve elde tutma oranı, dönem sonu müşteri, net büyüme, aylıksa yıllığa çevrilmiş kayıp ve ortalama müşteri ömrü hesaplanır.",
    en: "Enter customers at the start, customers lost and new customers to get churn and retention, end-of-period customers, net growth, annualised churn for monthly data and average lifetime."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

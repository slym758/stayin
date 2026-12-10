import { defineTool } from "@/core/define";

export default defineTool({
  id: "ltv-calculator",
  category: "business",
  icon: "bzLtv",
  slug: {
    tr: "musteri-yasam-boyu-degeri",
    en: "ltv-calculator"
  },
  name: {
    tr: "Müşteri yaşam boyu değeri (LTV)",
    en: "Customer lifetime value (LTV)"
  },
  summary: {
    tr: "LTV, LTV:CAC oranı ve CAC geri dönüş süresi",
    en: "LTV, LTV:CAC ratio and CAC payback"
  },
  keywords: {
    tr: [
      "ltv hesapla",
      "müşteri değeri",
      "ltv cac"
    ],
    en: [
      "ltv calculator",
      "customer lifetime value",
      "ltv cac ratio"
    ]
  },
  howItWorks: {
    tr: "Müşteri başına aylık gelir, brüt kâr marjı ve aylık kayıp oranından ortalama müşteri ömrü ve yaşam boyu değer hesaplanır. Edinme maliyetini (CAC) girersen LTV:CAC oranı ve CAC'nin kaç ayda geri döndüğü de gösterilir.",
    en: "Monthly revenue per customer, gross margin and monthly churn give the average lifetime and lifetime value. Add acquisition cost (CAC) to see the LTV:CAC ratio and how many months CAC takes to pay back."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

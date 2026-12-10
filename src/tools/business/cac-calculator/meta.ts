import { defineTool } from "@/core/define";

export default defineTool({
  id: "cac-calculator",
  category: "business",
  icon: "bzCac",
  slug: {
    tr: "musteri-edinme-maliyeti",
    en: "cac-calculator"
  },
  name: {
    tr: "Müşteri edinme maliyeti (CAC)",
    en: "Customer acquisition cost (CAC)"
  },
  summary: {
    tr: "Yeni bir müşteriyi kazanmak kaça mal oluyor",
    en: "What it costs to win one new customer"
  },
  keywords: {
    tr: [
      "cac hesapla",
      "müşteri kazanma maliyeti",
      "edinme maliyeti"
    ],
    en: [
      "cac calculator",
      "customer acquisition cost",
      "cost per acquisition"
    ]
  },
  howItWorks: {
    tr: "Dönemdeki pazarlama harcamasını, satış ekibi maliyetini ve kazanılan yeni müşteri sayısını gir; müşteri başına edinme maliyeti ve yalnız pazarlama payı hesaplanır.",
    en: "Enter marketing spend, sales team cost and new customers won in the period to get the acquisition cost per customer and the marketing-only share."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

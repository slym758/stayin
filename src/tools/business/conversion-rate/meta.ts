import { defineTool } from "@/core/define";

export default defineTool({
  id: "conversion-rate",
  category: "business",
  icon: "mousePointer",
  slug: {
    tr: "donusum-orani-hesapla",
    en: "conversion-rate-calculator"
  },
  name: {
    tr: "Dönüşüm oranı hesaplayıcı",
    en: "Conversion rate calculator"
  },
  summary: {
    tr: "Ziyaretçiden satışa dönüşümü ve ziyaretçi başı geliri hesapla",
    en: "Conversion rate and revenue per visitor"
  },
  keywords: {
    tr: [
      "dönüşüm oranı",
      "conversion rate",
      "e-ticaret"
    ],
    en: [
      "conversion rate calculator",
      "ecommerce conversion",
      "revenue per visitor"
    ]
  },
  howItWorks: {
    tr: "Dönüşüm sayısı ziyaretçi sayısına bölünür; ortalama sipariş değeriyle toplam gelir ve ziyaretçi başına gelir hesaplanır. Bir dönüşüm için kaç ziyaretçi gerektiği de gösterilir.",
    en: "Conversions are divided by visitors; with the average order value you get total revenue and revenue per visitor, plus how many visitors one conversion takes."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

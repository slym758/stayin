import { defineTool } from "@/core/define";

export default defineTool({
  id: "cpc-calculator",
  category: "business",
  icon: "mousePointer",
  slug: {
    tr: "cpc-hesapla",
    en: "cpc-calculator"
  },
  name: {
    tr: "CPC ve CPA hesaplayıcı",
    en: "CPC & CPA calculator"
  },
  summary: {
    tr: "Tıklama başı ve dönüşüm başı maliyeti hesapla",
    en: "Cost per click and cost per acquisition"
  },
  keywords: {
    tr: [
      "cpc",
      "tıklama başı maliyet",
      "cpa"
    ],
    en: [
      "cpc calculator",
      "cost per click",
      "cost per acquisition"
    ]
  },
  howItWorks: {
    tr: "Toplam harcama tıklama sayısına bölünerek CPC, dönüşüm sayısına bölünerek CPA bulunur; tıklamadan dönüşüm oranı da gösterilir.",
    en: "Total spend divided by clicks gives CPC and by conversions gives CPA; the click-to-conversion rate is shown as well."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

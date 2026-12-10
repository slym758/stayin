import { defineTool } from "@/core/define";

export default defineTool({
  id: "profit-margin",
  category: "business",
  icon: "badgePercent",
  slug: {
    tr: "kar-marji-hesapla",
    en: "profit-margin-calculator"
  },
  name: {
    tr: "Kâr marjı hesaplayıcı",
    en: "Profit margin calculator"
  },
  summary: {
    tr: "Maliyet ve satış fiyatından marj ve kâr oranı",
    en: "Margin and markup from cost and price"
  },
  keywords: {
    tr: [
      "kar marjı",
      "kar oranı",
      "brüt kar"
    ],
    en: [
      "profit margin",
      "margin calculator",
      "gross margin"
    ]
  },
  howItWorks: {
    tr: "Kâr marjı kârın satış fiyatına, kâr oranı (markup) ise maliyete oranıdır. Örneğin 75 liraya alınıp 100 liraya satılan bir ürünün marjı %25, kâr oranı %33'tür. İkisi birlikte gösterilir ki fiyatlandırmada karışmasın.",
    en: "Margin is profit divided by price; markup is profit divided by cost. Something bought for 75 and sold for 100 has a 25% margin and a 33% markup. Both are shown so pricing doesn't get mixed up."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

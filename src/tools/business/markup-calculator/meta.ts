import { defineTool } from "@/core/define";

export default defineTool({
  id: "markup-calculator",
  category: "business",
  icon: "tag",
  slug: {
    tr: "satis-fiyati-hesapla",
    en: "markup-calculator"
  },
  name: {
    tr: "Satış fiyatı (markup) hesaplayıcı",
    en: "Markup calculator"
  },
  summary: {
    tr: "Maliyete kâr oranı ve KDV ekleyerek satış fiyatını bul",
    en: "Find the selling price from cost, markup and tax"
  },
  keywords: {
    tr: [
      "satış fiyatı",
      "kar ekle",
      "fiyat hesapla"
    ],
    en: [
      "markup calculator",
      "selling price",
      "price from cost"
    ]
  },
  howItWorks: {
    tr: "Maliyete kâr oranı eklenerek vergisiz satış fiyatı, ardından KDV ile etiket fiyatı hesaplanır. Ortaya çıkan kâr ve kâr marjı da gösterilir.",
    en: "Markup is added to the cost for the pre-tax price, then tax for the shelf price. The resulting profit and margin are shown too."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

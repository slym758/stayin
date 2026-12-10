import { defineTool } from "@/core/define";

export default defineTool({
  id: "unit-price",
  category: "utilities",
  icon: "shoppingCart",
  slug: {
    tr: "birim-fiyat-karsilastir",
    en: "unit-price-calculator"
  },
  name: {
    tr: "Birim fiyat karşılaştırıcı",
    en: "Unit price comparison"
  },
  summary: {
    tr: "Hangi paket daha ucuz? Gram, litre ya da adet başına karşılaştır",
    en: "Which pack is cheaper? Compare per gram, litre or item"
  },
  keywords: {
    tr: [
      "birim fiyat",
      "hangisi ucuz",
      "market karşılaştırma"
    ],
    en: [
      "unit price calculator",
      "price per unit",
      "which is cheaper"
    ]
  },
  howItWorks: {
    tr: "İki ürünün fiyat ve miktarını gir; birim başı fiyatlar hesaplanır, hangisinin daha ucuz olduğu ve yüzde kaç tasarruf ettirdiği gösterilir. Büyük paketin her zaman ucuz olmadığını görmek için.",
    en: "Enter two products' price and amount; prices per unit are calculated and you see which is cheaper and by what percentage. Bigger packs aren't always better value."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

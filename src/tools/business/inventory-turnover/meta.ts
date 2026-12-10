import { defineTool } from "@/core/define";

export default defineTool({
  id: "inventory-turnover",
  category: "business",
  icon: "bzStock",
  slug: {
    tr: "stok-devir-hizi",
    en: "inventory-turnover-calculator"
  },
  name: {
    tr: "Stok devir hızı",
    en: "Inventory turnover calculator"
  },
  summary: {
    tr: "Stok kaç kez dönüyor, ortalama kaç gün kalıyor",
    en: "How often stock turns and how long it sits"
  },
  keywords: {
    tr: [
      "stok devir hızı",
      "stok devir süresi",
      "envanter devri"
    ],
    en: [
      "inventory turnover",
      "days in inventory",
      "stock turnover ratio"
    ]
  },
  howItWorks: {
    tr: "Dönemin satılan malın maliyetini, dönem başı ve sonu stok değerini gir; stok devir hızı, ürünlerin stokta ortalama kaç gün kaldığı ve ortalama stok hesaplanır.",
    en: "Enter cost of goods sold and opening and closing inventory to get inventory turnover, the average days stock sits and average inventory."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "average-order-value",
  category: "business",
  icon: "bzAov",
  slug: {
    tr: "ortalama-siparis-degeri",
    en: "average-order-value-calculator"
  },
  name: {
    tr: "Ortalama sipariş değeri",
    en: "Average order value"
  },
  summary: {
    tr: "Sipariş ve müşteri başına gelir",
    en: "Revenue per order and per customer"
  },
  keywords: {
    tr: [
      "sepet ortalaması",
      "ortalama sepet tutarı",
      "aov hesapla"
    ],
    en: [
      "average order value",
      "aov calculator",
      "basket size"
    ]
  },
  howItWorks: {
    tr: "Toplam geliri ve sipariş sayısını gir; ortalama sipariş (sepet) değeri hesaplanır. Müşteri sayısını da girersen müşteri başına gelir ve sipariş sayısı gösterilir.",
    en: "Enter total revenue and number of orders to get average order (basket) value. Add customers to see revenue and orders per customer."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

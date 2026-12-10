import { defineTool } from "@/core/define";

export default defineTool({
  id: "discount-calculator",
  category: "utilities",
  icon: "tag",
  slug: {
    tr: "indirim-hesapla",
    en: "discount-calculator"
  },
  name: {
    tr: "İndirim hesaplayıcı",
    en: "Discount calculator"
  },
  summary: {
    tr: "İndirimli fiyatı, tasarrufu ve art arda indirimleri hesapla",
    en: "Sale price, savings and stacked discounts"
  },
  keywords: {
    tr: [
      "indirim hesaplama",
      "indirimli fiyat",
      "yüzde indirim"
    ],
    en: [
      "discount calculator",
      "sale price",
      "percent off"
    ]
  },
  howItWorks: {
    tr: "Etiket fiyatına indirim uygulanır; isteğe bağlı ek indirim, ilk indirimden sonra kalan tutara uygulanır (mağazaların yaptığı gibi). Ödeyeceğin fiyat, tasarruf ve gerçek toplam indirim oranı gösterilir.",
    en: "The discount is applied to the price; an optional extra discount applies to what's left (as shops do). You see the price to pay, the saving and the real total discount."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

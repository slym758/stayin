import { defineTool } from "@/core/define";

export default defineTool({
  id: "commission-calculator",
  category: "business",
  icon: "handCoins",
  slug: {
    tr: "komisyon-hesapla",
    en: "commission-calculator"
  },
  name: {
    tr: "Komisyon hesaplayıcı",
    en: "Commission calculator"
  },
  summary: {
    tr: "Satış primini ve sabit maaşla toplam kazancı hesapla",
    en: "Sales commission and total pay with base salary"
  },
  keywords: {
    tr: [
      "komisyon",
      "satış primi",
      "prim hesapla"
    ],
    en: [
      "commission calculator",
      "sales commission",
      "commission rate"
    ]
  },
  howItWorks: {
    tr: "Satış tutarının, varsa eşik değerin üzerindeki kısmına komisyon oranı uygulanır; sabit maaş eklenerek toplam kazanç gösterilir.",
    en: "The commission rate is applied to sales above any threshold, and the base salary is added for total pay."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

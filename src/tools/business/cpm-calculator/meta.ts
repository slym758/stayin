import { defineTool } from "@/core/define";

export default defineTool({
  id: "cpm-calculator",
  category: "business",
  icon: "megaphone",
  slug: {
    tr: "cpm-hesapla",
    en: "cpm-calculator"
  },
  name: {
    tr: "CPM hesaplayıcı",
    en: "CPM calculator"
  },
  summary: {
    tr: "Bin gösterim maliyeti, toplam bütçe ya da gösterim sayısı",
    en: "Cost per thousand impressions, budget or impressions"
  },
  keywords: {
    tr: [
      "cpm",
      "bin gösterim maliyeti",
      "reklam bütçesi"
    ],
    en: [
      "cpm calculator",
      "cost per mille",
      "ad budget"
    ]
  },
  howItWorks: {
    tr: "Üç değerden ikisini gir, üçüncüsünü seç: CPM = maliyet / gösterim × 1000. Bütçe planlarken ne kadar gösterim alacağını ya da hedef gösterim için ne kadar harcayacağını bulursun.",
    en: "Enter two of the three values and solve for the third: CPM = cost / impressions × 1000. Plan how many impressions a budget buys, or what a target reach will cost."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

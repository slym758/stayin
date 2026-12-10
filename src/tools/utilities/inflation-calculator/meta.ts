import { defineTool } from "@/core/define";

export default defineTool({
  id: "inflation-calculator",
  category: "utilities",
  icon: "flame",
  slug: {
    tr: "enflasyon-hesapla",
    en: "inflation-calculator"
  },
  name: {
    tr: "Enflasyon hesaplayıcı",
    en: "Inflation calculator"
  },
  summary: {
    tr: "Paranın alım gücünün yıllar içinde ne kadar eridiğini gör",
    en: "See how much purchasing power money loses over time"
  },
  keywords: {
    tr: [
      "enflasyon",
      "alım gücü",
      "paranın değeri"
    ],
    en: [
      "inflation calculator",
      "purchasing power",
      "future value of money"
    ]
  },
  howItWorks: {
    tr: "Yıllık enflasyon ve süreyle bileşik fiyat artışı hesaplanır: bugün 1000 liralık sepetin gelecekte kaça çıkacağı ve bugünkü 1000 liranın gelecekte ne kadarlık alım gücü olacağı gösterilir.",
    en: "Compound price growth is calculated from annual inflation and the number of years: what today's basket will cost in the future, and what today's money will be worth then."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

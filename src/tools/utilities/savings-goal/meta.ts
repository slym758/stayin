import { defineTool } from "@/core/define";

export default defineTool({
  id: "savings-goal",
  category: "utilities",
  icon: "target",
  slug: {
    tr: "birikim-hedefi-hesapla",
    en: "savings-goal-calculator"
  },
  name: {
    tr: "Birikim hedefi hesaplayıcı",
    en: "Savings goal calculator"
  },
  summary: {
    tr: "Hedefe ulaşmak için her ay ne kadar biriktirmelisin?",
    en: "How much to save each month to reach a goal"
  },
  keywords: {
    tr: [
      "birikim hedefi",
      "ne kadar biriktirmeliyim",
      "tasarruf planı"
    ],
    en: [
      "savings goal",
      "how much to save",
      "savings plan"
    ]
  },
  howItWorks: {
    tr: "Hedef tutar, elindeki birikim, beklenen getiri ve süreyi gir; mevcut birikimin büyümesi hesaba katılarak her ay ayırman gereken tutar bulunur. Toplamın ne kadarının senden, ne kadarının getiriden geleceği de gösterilir.",
    en: "Enter the goal, what you already have, the expected return and the time; allowing for the growth of your current savings, the monthly amount you need to set aside is found, along with how much comes from you and how much from returns."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

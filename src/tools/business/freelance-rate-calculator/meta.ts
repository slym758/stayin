import { defineTool } from "@/core/define";

export default defineTool({
  id: "freelance-rate-calculator",
  category: "business",
  icon: "briefcase",
  slug: {
    tr: "serbest-calisan-ucret",
    en: "freelance-rate-calculator"
  },
  name: {
    tr: "Serbest çalışan ücret hesaplayıcı",
    en: "Freelance rate calculator"
  },
  summary: {
    tr: "Hedef gelirine göre saatlik ve günlük ücretini belirle",
    en: "Set your hourly and day rate from your income goal"
  },
  keywords: {
    tr: [
      "freelance ücret",
      "saatlik ücret",
      "serbest çalışan"
    ],
    en: [
      "freelance rate",
      "hourly rate calculator",
      "day rate"
    ]
  },
  howItWorks: {
    tr: "Hedef net gelirine iş giderlerini ve vergi payını ekleyip gereken yıllık ciroyu bulur, bunu gerçekten faturalandırabileceğin saatlere böler. Tatiller, hastalık ve faturalanmayan işler için haftalık saati ve çalışma haftasını gerçekçi gir.",
    en: "Your target income plus business costs and taxes gives the revenue you need, which is divided by the hours you can actually bill. Be realistic about billable hours and working weeks to cover holidays, sickness and admin."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

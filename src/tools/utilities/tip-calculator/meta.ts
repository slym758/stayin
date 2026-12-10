import { defineTool } from "@/core/define";

export default defineTool({
  id: "tip-calculator",
  category: "utilities",
  icon: "handCoins",
  slug: {
    tr: "bahsis-hesapla",
    en: "tip-calculator"
  },
  name: {
    tr: "Bahşiş hesaplayıcı",
    en: "Tip calculator"
  },
  summary: {
    tr: "Bahşişi ve kişi başı ödenecek tutarı hesapla",
    en: "Work out the tip and what each person pays"
  },
  keywords: {
    tr: [
      "bahşiş",
      "servis ücreti",
      "hesap bölüşme"
    ],
    en: [
      "tip calculator",
      "gratuity",
      "tip per person"
    ]
  },
  howItWorks: {
    tr: "Hesaba seçtiğin yüzdede bahşiş eklenir ve toplam kişi sayısına bölünür; toplam bahşiş ve kişi başı bahşiş de ayrıca gösterilir.",
    en: "A tip at your chosen percentage is added to the bill and split between everyone; the total and per-person tip are shown separately."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

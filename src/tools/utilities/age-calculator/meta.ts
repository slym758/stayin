import { defineTool } from "@/core/define";

export default defineTool({
  id: "age-calculator",
  category: "utilities",
  icon: "cake",
  slug: {
    tr: "yas-hesapla",
    en: "age-calculator"
  },
  name: {
    tr: "Yaş hesaplayıcı",
    en: "Age calculator"
  },
  summary: {
    tr: "Tam yaşını yıl, ay, gün olarak ve sonraki doğum gününü gör",
    en: "Exact age in years, months and days, and your next birthday"
  },
  keywords: {
    tr: [
      "yaş hesaplama",
      "kaç yaşındayım",
      "doğum günü"
    ],
    en: [
      "age calculator",
      "how old am i",
      "birthday countdown"
    ]
  },
  howItWorks: {
    tr: "Doğum tarihinden bugüne (ya da seçtiğin bir tarihe) kadar geçen süre yıl, ay, gün olarak hesaplanır; toplam gün, hafta ve ay, doğduğun haftanın günü ve sonraki doğum gününe kalan gün de gösterilir.",
    en: "Time from your date of birth to today (or a date you choose) is given in years, months and days, with total days, weeks and months, the weekday you were born and days until your next birthday."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

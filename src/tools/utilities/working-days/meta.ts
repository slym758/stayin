import { defineTool } from "@/core/define";

export default defineTool({
  id: "working-days",
  category: "utilities",
  icon: "briefcase",
  slug: {
    tr: "is-gunu-hesapla",
    en: "working-days-calculator"
  },
  name: {
    tr: "İş günü hesaplayıcı",
    en: "Working days calculator"
  },
  summary: {
    tr: "İki tarih arasındaki iş günlerini tatilleri düşerek say",
    en: "Count working days between dates, minus holidays"
  },
  keywords: {
    tr: [
      "iş günü hesaplama",
      "mesai günü",
      "resmi tatil"
    ],
    en: [
      "working days calculator",
      "business days",
      "workdays between dates"
    ]
  },
  howItWorks: {
    tr: "Hafta sonları ve istersen Türkiye'nin sabit tarihli resmi tatilleri (1 Ocak, 23 Nisan, 1 Mayıs, 19 Mayıs, 15 Temmuz, 30 Ağustos, 29 Ekim) düşülerek iş günü ve iş saati sayılır. Bayramlar gibi her yıl değişen tatilleri ek tarih olarak girebilirsin.",
    en: "Weekends and, optionally, Turkey's fixed public holidays are excluded to count working days and hours. Add movable or local holidays as extra dates."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

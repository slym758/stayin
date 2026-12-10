import { defineTool } from "@/core/define";

export default defineTool({
  id: "simple-interest",
  category: "utilities",
  icon: "landmark",
  slug: {
    tr: "mevduat-faizi-hesapla",
    en: "simple-interest-calculator"
  },
  name: {
    tr: "Mevduat (basit) faiz hesaplayıcı",
    en: "Simple interest calculator"
  },
  summary: {
    tr: "Vadeli mevduatın gün sayısına göre net getirisini hesapla",
    en: "Net return of a fixed-term deposit by number of days"
  },
  keywords: {
    tr: [
      "mevduat faizi",
      "vadeli hesap",
      "basit faiz"
    ],
    en: [
      "simple interest",
      "deposit interest",
      "fixed deposit calculator"
    ]
  },
  howItWorks: {
    tr: "Bankaların vadeli mevduatta kullandığı formül uygulanır: anapara × yıllık faiz × gün / 36500. Stopaj (gelir vergisi kesintisi) düşülerek net faiz, vade sonu tutarı ve günlük getiri gösterilir. Stopaj oranını kendi ürününe göre değiştirebilirsin.",
    en: "The formula banks use for term deposits is applied: principal × annual rate × days / 36500. Withholding tax is deducted to show net interest, the amount at maturity and the daily return. Change the tax rate to match your product."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

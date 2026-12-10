import { defineTool } from "@/core/define";

export default defineTool({
  id: "time-calculator",
  category: "utilities",
  icon: "clock",
  slug: {
    tr: "saat-hesapla",
    en: "time-calculator"
  },
  name: {
    tr: "Saat ve süre toplama",
    en: "Time calculator"
  },
  summary: {
    tr: "sa:dk:sn biçimindeki süreleri topla ya da çıkar",
    en: "Add or subtract durations in h:mm:ss"
  },
  keywords: {
    tr: [
      "saat toplama",
      "süre hesaplama",
      "dakika toplama"
    ],
    en: [
      "time calculator",
      "add hours and minutes",
      "duration addition"
    ]
  },
  howItWorks: {
    tr: "İki süreyi 2:45:30 ya da 45:00 biçiminde yaz; toplanır ya da çıkarılır, sonuç sa:dk:sn ile toplam saniye, dakika ve ondalık saat olarak verilir. Video sürelerini, antrenman zamanlarını ya da mesaiyi toplamak için.",
    en: "Write two durations as 2:45:30 or 45:00 to add or subtract them; the result is given as h:mm:ss plus total seconds, minutes and decimal hours. For summing video lengths, workouts or hours worked."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

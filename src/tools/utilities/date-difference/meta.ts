import { defineTool } from "@/core/define";

export default defineTool({
  id: "date-difference",
  category: "utilities",
  icon: "calendarRange",
  slug: {
    tr: "iki-tarih-arasi-gun",
    en: "date-difference-calculator"
  },
  name: {
    tr: "İki tarih arası gün hesaplama",
    en: "Days between dates"
  },
  summary: {
    tr: "İki tarih arasındaki gün, hafta, ay ve yıl farkı",
    en: "Days, weeks, months and years between two dates"
  },
  keywords: {
    tr: [
      "iki tarih arası",
      "gün hesaplama",
      "kaç gün kaldı"
    ],
    en: [
      "days between dates",
      "date difference",
      "date calculator"
    ]
  },
  howItWorks: {
    tr: "İki tarih arasındaki fark toplam gün, yıl-ay-gün, hafta, saat ve dakika olarak gösterilir; hafta sonu hariç iş günü sayısı da hesaplanır. Bitiş gününü dahil etmeyi seçebilirsin. Hesap UTC üzerinden yapıldığı için yaz saati değişimleri sonucu bozmaz.",
    en: "The difference is shown in total days, years-months-days, weeks, hours and minutes, plus the number of weekdays. You can include the end day. Calculations use UTC so daylight-saving changes don't skew the result."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

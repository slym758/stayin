import { defineTool } from "@/core/define";

export default defineTool({
  id: "timezone-converter",
  category: "utilities",
  icon: "globe",
  slug: {
    tr: "saat-dilimi-cevirici",
    en: "time-zone-converter"
  },
  name: {
    tr: "Saat dilimi çevirici",
    en: "Time zone converter"
  },
  summary: {
    tr: "Bir saatin farklı şehirlerde kaç olduğunu bul, toplantı planla",
    en: "See a time across cities and plan meetings"
  },
  keywords: {
    tr: [
      "saat farkı",
      "saat dilimi",
      "türkiye saati new york"
    ],
    en: [
      "time zone converter",
      "time difference",
      "meeting planner"
    ]
  },
  howItWorks: {
    tr: "Bir tarih-saat ve saat dilimi seç; eklediğin her şehirde aynı anın yerel saati, UTC farkıyla gösterilir. 💼 mesai, 🌙 gece saatini işaret eder; toplantıyı herkese uygun saate denk getirmek kolaylaşır. Yaz saati geçişleri tarayıcının saat dilimi veritabanından otomatik hesaplanır.",
    en: "Pick a date, time and zone to see that moment in every city you add, with its UTC offset. 💼 marks working hours and 🌙 night, so you can find a slot that suits everyone. Daylight saving is handled by the browser's time-zone database."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

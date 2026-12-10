import { defineTool } from "@/core/define";

export default defineTool({
  id: "add-days",
  category: "utilities",
  icon: "calendarPlus",
  slug: {
    tr: "tarihe-gun-ekle",
    en: "add-days-to-date"
  },
  name: {
    tr: "Tarihe gün / ay ekle",
    en: "Add days to a date"
  },
  summary: {
    tr: "Bir tarihe gün, hafta, ay, yıl ya da iş günü ekle veya çıkar",
    en: "Add or subtract days, weeks, months, years or business days"
  },
  keywords: {
    tr: [
      "tarihe gün ekle",
      "vade hesapla",
      "90 gün sonra"
    ],
    en: [
      "add days to date",
      "date plus days",
      "business days from date"
    ]
  },
  howItWorks: {
    tr: "Başlangıç tarihine istediğin kadar gün, hafta, ay, yıl ya da hafta sonlarını atlayarak iş günü eklenir (eksi değerle çıkarılır). Ay eklerken 31 Ocak + 1 ay gibi durumlarda ayın son gününe yuvarlanır. Vade, teslim ve deneme süresi hesapları için.",
    en: "Add any number of days, weeks, months, years or business days (skipping weekends) to a date, or subtract with a negative number. Adding months clamps to the month's last day (31 Jan + 1 month). For due dates, deliveries and trial periods."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "week-number",
  category: "utilities",
  icon: "calendarDays",
  slug: {
    tr: "hafta-numarasi",
    en: "week-number"
  },
  name: {
    tr: "Kaçıncı hafta? (ISO hafta)",
    en: "Week number (ISO)"
  },
  summary: {
    tr: "Bir tarihin ISO hafta numarası, yılın günü ve çeyreği",
    en: "ISO week number, day of year and quarter of a date"
  },
  keywords: {
    tr: [
      "hafta numarası",
      "kaçıncı hafta",
      "iso hafta"
    ],
    en: [
      "week number",
      "what week is it",
      "iso week"
    ]
  },
  howItWorks: {
    tr: "ISO 8601'e göre haftalar pazartesi başlar ve yılın ilk perşembesini içeren hafta 1. haftadır; bu yüzden ocak başı önceki yılın 52/53. haftası olabilir. Haftanın pazartesi-pazar aralığı, yılın günü, çeyrek ve ISO hafta tarihi (2026-W05-3) gösterilir.",
    en: "Under ISO 8601 weeks start on Monday and week 1 contains the year's first Thursday, so early January can belong to the previous year's week 52/53. You get the Monday–Sunday range, day of year, quarter and ISO week date (2026-W05-3)."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "duration-calculator",
  category: "utilities",
  icon: "hourglass",
  slug: {
    tr: "sure-hesapla",
    en: "duration-calculator"
  },
  name: {
    tr: "Başlangıç-bitiş süre hesaplayıcı",
    en: "Duration between two times"
  },
  summary: {
    tr: "İki tarih-saat arasındaki süreyi molayı düşerek hesapla",
    en: "Time between two date-times, minus breaks"
  },
  keywords: {
    tr: [
      "çalışma süresi",
      "mesai hesapla",
      "iki saat arası"
    ],
    en: [
      "duration calculator",
      "hours between times",
      "timesheet calculator"
    ]
  },
  howItWorks: {
    tr: "Başlangıç ve bitiş günü ile saatini gir; aradaki süre mola düşülerek saat-dakika ve ondalık saat olarak hesaplanır. Gece yarısını geçen vardiyalar için bitiş gününü ertesi gün seçmen yeterli.",
    en: "Enter the start and end day and time; the time between, minus breaks, is shown in hours and minutes and as decimal hours. For overnight shifts, just set the end date to the next day."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "date-format-converter",
  category: "utilities",
  icon: "utDateFmt",
  slug: {
    tr: "tarih-bicimi-donustur",
    en: "date-format-converter"
  },
  name: {
    tr: "Tarih biçimi dönüştürücü",
    en: "Date format converter"
  },
  summary: {
    tr: "ISO 8601, Unix, RFC 2822 ve \"3 gün önce\" biçimleri",
    en: "ISO 8601, Unix, RFC 2822 and \"3 days ago\" formats"
  },
  keywords: {
    tr: [
      "iso 8601",
      "tarih formatı",
      "kaç gün önce"
    ],
    en: [
      "iso 8601 converter",
      "relative time",
      "date format"
    ]
  },
  howItWorks: {
    tr: "Bir tarih, saat ya da Unix zaman damgası yaz (11.12.2026 14:30, 2026-12-11, 1796900000); ISO 8601 (yerel ve UTC), RFC 2822, Unix saniye/milisaniye, uzun biçim, ISO hafta, yılın günü ve şimdiye göre göreli zaman gösterilir.",
    en: "Type a date, time or Unix timestamp (11/12/2026 14:30, 2026-12-11, 1796900000) to see ISO 8601 (local and UTC), RFC 2822, Unix seconds/milliseconds, long form, ISO week, day of year and time relative to now."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

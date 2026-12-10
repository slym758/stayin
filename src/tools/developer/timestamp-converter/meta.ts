import { defineTool } from "@/core/define";

export default defineTool({
  id: "timestamp-converter",
  category: "developer",
  icon: "timer",
  slug: {
    tr: "unix-zaman-damgasi",
    en: "unix-timestamp-converter"
  },
  name: {
    tr: "Unix zaman damgası dönüştürücü",
    en: "Unix timestamp converter"
  },
  summary: {
    tr: "Epoch saniye/milisaniyeyi tarihe, tarihi zaman damgasına çevir",
    en: "Convert epoch seconds/milliseconds to dates and back"
  },
  keywords: {
    tr: [
      "unix zaman",
      "epoch",
      "timestamp çevir"
    ],
    en: [
      "unix timestamp",
      "epoch converter",
      "timestamp to date"
    ]
  },
  howItWorks: {
    tr: "Saniye, milisaniye, mikrosaniye ve nanosaniye basamak sayısından otomatik anlaşılır; ISO 8601 ve diğer tarih metinleri de kabul edilir. Sonuç seçtiğin saat diliminde ve UTC'de, göreli olarak (\"3 gün önce\"), ISO 8601, RFC 2822, yılın günü ve ISO hafta numarasıyla gösterilir. Şu anki zaman damgası canlı olarak sayar.",
    en: "Seconds, milliseconds, microseconds and nanoseconds are detected from the number of digits; ISO 8601 and other date strings work too. The result is shown in your chosen time zone and UTC, relatively (\"3 days ago\"), as ISO 8601 and RFC 2822, with the day of year and ISO week. The current timestamp ticks live."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false,
  featured: true
});

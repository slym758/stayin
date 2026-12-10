import { defineTool } from "@/core/define";

export default defineTool({
  id: "cron-helper",
  category: "developer",
  icon: "clock",
  slug: {
    tr: "cron-ifadesi",
    en: "cron-expression"
  },
  name: {
    tr: "Cron ifadesi yardımcısı",
    en: "Cron expression helper"
  },
  summary: {
    tr: "Cron ifadesini düz cümleye çevir, sonraki çalışma zamanlarını gör",
    en: "Explain a cron expression and see its next run times"
  },
  keywords: {
    tr: [
      "cron",
      "crontab",
      "zamanlanmış görev"
    ],
    en: [
      "cron expression",
      "crontab",
      "cron schedule"
    ]
  },
  howItWorks: {
    tr: "Beş alanlı standart cron ifadesi (dakika, saat, ayın günü, ay, haftanın günü) çözülür; aralık, liste, adım, ay ve gün adları ile @daily gibi kısayollar desteklenir. İfade Türkçe ya da İngilizce bir cümleyle açıklanır ve bilgisayarının saat diliminde sonraki 10 çalışma zamanı hesaplanır.",
    en: "A standard five-field cron expression (minute, hour, day of month, month, day of week) is parsed, with ranges, lists, steps, month and day names and shortcuts like @daily. It is explained in a plain sentence and the next 10 run times are calculated in your local time zone."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});

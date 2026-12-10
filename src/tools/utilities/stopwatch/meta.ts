import { defineTool } from "@/core/define";

export default defineTool({
  id: "stopwatch",
  category: "utilities",
  icon: "timer",
  slug: {
    tr: "kronometre",
    en: "stopwatch"
  },
  name: {
    tr: "Kronometre",
    en: "Stopwatch"
  },
  summary: {
    tr: "Salise hassasiyetinde kronometre, tur kaydı ve kopyalanabilir tur listesi",
    en: "Stopwatch with centiseconds, laps and a copyable lap list"
  },
  keywords: {
    tr: [
      "kronometre",
      "online kronometre",
      "tur zamanı"
    ],
    en: [
      "online stopwatch",
      "lap timer",
      "stopwatch with laps"
    ]
  },
  howItWorks: {
    tr: "Başlat, durdur, tur al ve sıfırla; klavyeden Boşluk, L ve R tuşlarıyla da kontrol edebilirsin. Her tur süresi ile toplam süre listelenir; en hızlı tur yeşil, en yavaş kırmızı görünür. Süre tarayıcının yüksek çözünürlüklü saatiyle ölçülür.",
    en: "Start, stop, lap and reset, also with the Space, L and R keys. Each lap's split and the running total are listed; the fastest lap shows green and the slowest red. Time is measured with the browser's high-resolution clock."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

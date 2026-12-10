import { defineTool } from "@/core/define";

export default defineTool({
  id: "user-agent",
  category: "developer",
  icon: "monitor",
  slug: {
    tr: "user-agent-coz",
    en: "user-agent-parser"
  },
  name: {
    tr: "User-Agent çözücü",
    en: "User-Agent parser"
  },
  summary: {
    tr: "Tarayıcı, motor, işletim sistemi ve cihazı UA metninden bul",
    en: "Find browser, engine, OS and device in a UA string"
  },
  keywords: {
    tr: [
      "user agent",
      "tarayıcı bilgisi",
      "ua çöz"
    ],
    en: [
      "user agent parser",
      "parse user agent",
      "browser detection"
    ]
  },
  howItWorks: {
    tr: "Sunucu kayıtlarından ya da analiz araçlarından kopyaladığın User-Agent metni okunur ve tarayıcı (Chrome, Edge, Safari, Firefox, Samsung…), sürümü, motoru, işletim sistemi ve cihaz türü çıkarılır. UA metinleri taklit edilebildiği için sonuç bir tahmindir.",
    en: "A User-Agent string from server logs or analytics is read and the browser (Chrome, Edge, Safari, Firefox, Samsung…), version, engine, OS and device type are worked out. UA strings can be faked, so treat it as an estimate."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

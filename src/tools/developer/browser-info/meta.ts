import { defineTool } from "@/core/define";

export default defineTool({
  id: "browser-info",
  category: "developer",
  icon: "monitorSmartphone",
  slug: {
    tr: "tarayici-bilgisi",
    en: "browser-info"
  },
  name: {
    tr: "Tarayıcı ve cihaz bilgisi",
    en: "Browser & device info"
  },
  summary: {
    tr: "Ekran, pencere, piksel oranı, dil, saat dilimi, GPU ve daha fazlası",
    en: "Screen, viewport, pixel ratio, language, time zone, GPU and more"
  },
  keywords: {
    tr: [
      "tarayıcı bilgisi",
      "ekran çözünürlüğü",
      "user agent ne"
    ],
    en: [
      "what is my browser",
      "screen resolution",
      "browser info"
    ]
  },
  howItWorks: {
    tr: "Tarayıcının sayfalara açıkça verdiği bilgiler okunur: User-Agent, diller, ekran ve pencere boyutu, piksel oranı, renk ve tema tercihleri, dokunmatik desteği, çekirdek sayısı, GPU, bağlantı türü ve saat dilimi. Hiçbir şey gönderilmez; destek ekiplerine hata bildirirken tek tıkla kopyalayabilirsin.",
    en: "Reads what your browser openly shares with pages: User-Agent, languages, screen and viewport size, pixel ratio, colour and theme preferences, touch support, CPU cores, GPU, connection type and time zone. Nothing is sent; copy it in one click for a bug report."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});

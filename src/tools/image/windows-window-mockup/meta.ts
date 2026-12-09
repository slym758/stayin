import { defineTool } from "@/core/define";

export default defineTool({
  id: "windows-window-mockup",
  category: "image",
  icon: "winwin",
  slug: {
    tr: "windows-pencere-mockup",
    en: "windows-window-mockup"
  },
  name: {
    tr: "Windows penceresi mockup",
    en: "Windows window mockup"
  },
  summary: {
    tr: "Ekran görüntüsünü Windows tarzı bir pencereye koy",
    en: "Put a screenshot in a Windows-style window"
  },
  keywords: {
    tr: [
      "windows pencere",
      "windows mockup",
      "masaüstü uygulama"
    ],
    en: [
      "windows window",
      "windows app mockup",
      "desktop screenshot frame"
    ]
  },
  howItWorks: {
    tr: "Solda başlık, sağda küçült, büyüt ve kapat düğmeleri olan Windows tarzı bir pencere çubuğu eklenir. Windows uygulamalarını dokümantasyon ve eğitimlerde göstermek için kullan.",
    en: "A Windows-style title bar with the title on the left and minimise, maximise and close on the right is added. Use it to show Windows apps in docs and tutorials."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp",
      "image/avif"
    ],
    produces: [
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

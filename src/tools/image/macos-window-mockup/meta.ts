import { defineTool } from "@/core/define";

export default defineTool({
  id: "macos-window-mockup",
  category: "image",
  icon: "macwin",
  slug: {
    tr: "macos-pencere-mockup",
    en: "macos-window-mockup"
  },
  name: {
    tr: "macOS penceresi mockup",
    en: "macOS window mockup"
  },
  summary: {
    tr: "Ekran görüntüsünü macOS tarzı bir pencereye koy",
    en: "Put a screenshot in a macOS-style window"
  },
  keywords: {
    tr: [
      "mac pencere",
      "macos mockup",
      "uygulama ekran görüntüsü"
    ],
    en: [
      "macos window",
      "mac app mockup",
      "app screenshot frame"
    ]
  },
  howItWorks: {
    tr: "Üç renkli pencere düğmeleri ve ortalanmış başlığıyla macOS tarzı bir pencere çubuğu eklenir. Masaüstü uygulamaları, terminal ve kod ekran görüntüleri için uygundur.",
    en: "A macOS-style title bar with the three coloured buttons and a centred title is added. Suited to desktop apps, terminal and code screenshots."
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

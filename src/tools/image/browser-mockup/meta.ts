import { defineTool } from "@/core/define";

export default defineTool({
  id: "browser-mockup",
  category: "image",
  icon: "browserwin",
  slug: {
    tr: "tarayici-mockup",
    en: "browser-mockup"
  },
  name: {
    tr: "Tarayıcı penceresi mockup",
    en: "Browser mockup"
  },
  summary: {
    tr: "Web sitesi ekran görüntüsünü tarayıcı penceresine yerleştir",
    en: "Put a website screenshot in a browser window"
  },
  keywords: {
    tr: [
      "tarayıcı mockup",
      "web sitesi mockup",
      "browser çerçeve"
    ],
    en: [
      "browser mockup",
      "website mockup",
      "browser frame"
    ]
  },
  howItWorks: {
    tr: "Ekran görüntüsünün üstüne pencere düğmeleri ve adres çubuğu olan bir tarayıcı başlığı eklenir; adres çubuğuna istediğin alan adını yazabilirsin. Portfolyo, ürün sayfası ve sunumlarda bir web sitesini göstermenin en temiz yolu.",
    en: "A browser header with window buttons and an address bar is added above the screenshot; type any domain into the address bar. The cleanest way to show a website in a portfolio, product page or slide deck."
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

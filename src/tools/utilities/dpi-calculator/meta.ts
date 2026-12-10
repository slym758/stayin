import { defineTool } from "@/core/define";

export default defineTool({
  id: "dpi-calculator",
  category: "utilities",
  icon: "monitor",
  slug: {
    tr: "ppi-hesapla",
    en: "ppi-calculator"
  },
  name: {
    tr: "Ekran PPI / DPI hesaplayıcı",
    en: "Screen PPI calculator"
  },
  summary: {
    tr: "Çözünürlük ve ekran boyutundan piksel yoğunluğu",
    en: "Pixel density from resolution and screen size"
  },
  keywords: {
    tr: [
      "ppi hesapla",
      "piksel yoğunluğu",
      "ekran keskinliği"
    ],
    en: [
      "ppi calculator",
      "pixel density",
      "screen dpi"
    ]
  },
  howItWorks: {
    tr: "PPI = √(genişlik² + yükseklik²) / köşegen (inç). Piksel aralığı, ekranın fiziksel boyutu ve piksellerin göze ayrı görünmediği yaklaşık izleme mesafesi de hesaplanır. Monitör ve telefon karşılaştırmak için.",
    en: "PPI = √(width² + height²) / diagonal (inches). Dot pitch, the physical screen size and the approximate distance at which pixels blend together are shown too. For comparing monitors and phones."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

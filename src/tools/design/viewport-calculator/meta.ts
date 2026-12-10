import { defineTool } from "@/core/define";

export default defineTool({
  id: "viewport-calculator",
  category: "design",
  icon: "utViewport",
  slug: {
    tr: "px-vw-cevir",
    en: "px-to-vw-calculator"
  },
  name: {
    tr: "px → vw/vh hesaplayıcı",
    en: "px to vw/vh calculator"
  },
  summary: {
    tr: "Piksel değerini ekran birimlerine çevir",
    en: "Convert pixels to viewport units"
  },
  keywords: {
    tr: [
      "px vw",
      "viewport birimi",
      "vh hesapla"
    ],
    en: [
      "px to vw",
      "viewport units",
      "vw calculator"
    ]
  },
  howItWorks: {
    tr: "Piksel değerini ve tasarımının ekran genişliği ile yüksekliğini gir; vw, vh, vmin, vmax ve rem karşılıkları hesaplanır. Tasarım dosyasındaki ölçüleri ekranla büyüyen CSS'e aktarmak için.",
    en: "Enter a pixel value and your design's viewport width and height to get vw, vh, vmin, vmax and rem equivalents. For turning design measurements into CSS that scales with the screen."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

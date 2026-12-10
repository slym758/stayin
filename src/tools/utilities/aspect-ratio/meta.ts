import { defineTool } from "@/core/define";

export default defineTool({
  id: "aspect-ratio",
  category: "utilities",
  icon: "ratio",
  slug: {
    tr: "en-boy-orani-hesapla",
    en: "aspect-ratio-calculator"
  },
  name: {
    tr: "En-boy oranı hesaplayıcı",
    en: "Aspect ratio calculator"
  },
  summary: {
    tr: "Çözünürlüğün oranını bul, oranı koruyarak yeniden boyutlandır",
    en: "Find a resolution's aspect ratio and resize keeping it"
  },
  keywords: {
    tr: [
      "en boy oranı",
      "16:9 hesapla",
      "oran koruyarak boyutlandır"
    ],
    en: [
      "aspect ratio calculator",
      "16:9 calculator",
      "resize keep ratio"
    ]
  },
  howItWorks: {
    tr: "Genişlik ve yükseklik sadeleştirilerek oran bulunur (1920×1080 = 16:9) ve yaygın kullanımı gösterilir. Yeni bir genişlik girersen oranı bozmadan gereken yükseklik hesaplanır; video, sosyal medya görseli ve web tasarımı için.",
    en: "Width and height are reduced to the ratio (1920×1080 = 16:9) with its common use. Enter a new width to get the height that keeps the ratio, for video, social images and web design."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

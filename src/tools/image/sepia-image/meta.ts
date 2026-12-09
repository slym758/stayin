import { defineTool } from "@/core/define";

export default defineTool({
  id: "sepia-image",
  category: "image",
  icon: "coffee",
  slug: {
    tr: "sepya-efekti",
    en: "sepia-filter"
  },
  name: {
    tr: "Sepya efekti",
    en: "Sepia filter"
  },
  summary: {
    tr: "Eski fotoğraflardaki sıcak kahverengi tonu ver",
    en: "Give a photo the warm brown tone of old prints"
  },
  keywords: {
    tr: [
      "sepya",
      "eski fotoğraf efekti",
      "kahverengi ton",
      "nostaljik"
    ],
    en: [
      "sepia",
      "old photo effect",
      "vintage brown",
      "nostalgic"
    ]
  },
  howItWorks: {
    tr: "Klasik sepya matrisi her rengi sıcak kahverengi tonlara taşır; eski albümlerdeki baskıların rengini andırır. Yoğunluk kaydırıcısıyla etkiyi hafifletip orijinal renklerin bir kısmını koruyabilirsin.",
    en: "The classic sepia matrix moves every colour towards warm browns, like prints in an old album. Use the strength slider to soften it and keep some of the original colour."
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
      "image/*"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

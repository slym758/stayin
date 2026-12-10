import { defineTool } from "@/core/define";

export default defineTool({
  id: "type-scale-generator",
  category: "design",
  icon: "dsScale",
  slug: {
    tr: "yazi-olcegi-olustur",
    en: "type-scale-generator"
  },
  name: {
    tr: "Yazı boyutu ölçeği",
    en: "Type scale generator"
  },
  summary: {
    tr: "Temel boyut ve orandan uyumlu başlık boyutları",
    en: "Harmonious heading sizes from a base size and ratio"
  },
  keywords: {
    tr: [
      "tipografi ölçeği",
      "font boyutları",
      "modüler ölçek"
    ],
    en: [
      "type scale",
      "modular scale",
      "font size scale"
    ]
  },
  howItWorks: {
    tr: "Temel yazı boyutunu ve müzik aralıklarından gelen bir oran seç (küçük üçlü, tam dörtlü, altın oran…); xs'ten 6xl'e kadar boyutlar örnek metinle gösterilir ve CSS değişkenleri olarak kopyalanır.",
    en: "Choose a base size and a ratio borrowed from musical intervals (minor third, perfect fourth, golden ratio…); sizes from xs to 6xl are shown with sample text and copied as CSS variables."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

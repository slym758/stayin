import { defineTool } from "@/core/define";

export default defineTool({
  id: "avif-to-jpg",
  category: "image",
  icon: "convert",
  slug: {
    tr: "avif-jpg-donustur",
    en: "avif-to-jpg"
  },
  name: {
    tr: "AVIF'ten JPG'ye",
    en: "AVIF to JPG"
  },
  summary: {
    tr: "AVIF resimleri JPG biçimine çevir, tek tek ya da toplu",
    en: "Convert AVIF images to JPG, one or many"
  },
  keywords: {
    tr: [
      "avif jpg",
      "avif to jpg",
      "avif jpg çevir",
      "avif dosyasını jpg yap"
    ],
    en: [
      "avif to jpg",
      "convert avif to jpg",
      "avif jpg converter",
      "avif 2 jpg"
    ]
  },
  howItWorks: {
    tr: "AVIF çok verimli ama yeni bir biçim; birçok program ve sistem henüz açamıyor. JPG'ye çevirerek paylaşılabilir hale getir. Çözme işini tarayıcının kendi AVIF desteği yapar.",
    en: "AVIF is very efficient but new, and many apps and systems still can't open it. Convert to JPG to make it shareable. Decoding uses your browser's own AVIF support."
  },
  io: {
    accepts: [
      "image/avif"
    ],
    produces: [
      "image/jpeg"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

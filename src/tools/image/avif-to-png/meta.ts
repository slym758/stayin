import { defineTool } from "@/core/define";

export default defineTool({
  id: "avif-to-png",
  category: "image",
  icon: "convert",
  slug: {
    tr: "avif-png-donustur",
    en: "avif-to-png"
  },
  name: {
    tr: "AVIF'ten PNG'ye",
    en: "AVIF to PNG"
  },
  summary: {
    tr: "AVIF resimleri PNG biçimine çevir, tek tek ya da toplu",
    en: "Convert AVIF images to PNG, one or many"
  },
  keywords: {
    tr: [
      "avif png",
      "avif to png",
      "avif png çevir",
      "avif dosyasını png yap"
    ],
    en: [
      "avif to png",
      "convert avif to png",
      "avif png converter",
      "avif 2 png"
    ]
  },
  howItWorks: {
    tr: "AVIF dosyasını kayıpsız PNG'ye çevirerek düzenleme programlarında açılabilir yapar, saydamlığı korur. Çözme işini tarayıcının kendi AVIF desteği yapar.",
    en: "Turns an AVIF into a lossless PNG that editing apps can open, keeping transparency. Decoding uses your browser's own AVIF support."
  },
  io: {
    accepts: [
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

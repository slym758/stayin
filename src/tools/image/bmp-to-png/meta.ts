import { defineTool } from "@/core/define";

export default defineTool({
  id: "bmp-to-png",
  category: "image",
  icon: "convert",
  slug: {
    tr: "bmp-png-donustur",
    en: "bmp-to-png"
  },
  name: {
    tr: "BMP'den PNG'ye",
    en: "BMP to PNG"
  },
  summary: {
    tr: "BMP resimleri PNG biçimine çevir, tek tek ya da toplu",
    en: "Convert BMP images to PNG, one or many"
  },
  keywords: {
    tr: [
      "bmp png",
      "bmp to png",
      "bmp png çevir",
      "bmp dosyasını png yap"
    ],
    en: [
      "bmp to png",
      "convert bmp to png",
      "bmp png converter",
      "bmp 2 png"
    ]
  },
  howItWorks: {
    tr: "BMP sıkıştırılmamış, çok büyük dosyalardır. PNG'ye çevirmek, tek bir piksel bile değişmeden boyutu genellikle onda birine indirir.",
    en: "BMP files are uncompressed and huge. Converting to PNG usually cuts the size to a tenth without changing a single pixel."
  },
  io: {
    accepts: [
      "image/bmp"
    ],
    produces: [
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

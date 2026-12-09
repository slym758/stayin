import { defineTool } from "@/core/define";

export default defineTool({
  id: "batch-convert",
  category: "image",
  icon: "convert",
  slug: {
    tr: "toplu-resim-donustur",
    en: "batch-convert-images"
  },
  name: {
    tr: "Toplu resim dönüştür",
    en: "Batch convert images"
  },
  summary: {
    tr: "Karışık biçimdeki resimleri tek bir biçime çevir",
    en: "Convert a mix of formats to one format"
  },
  keywords: {
    tr: [
      "toplu dönüştür",
      "çoklu resim çevir",
      "hepsini jpg yap",
      "hepsini png yap"
    ],
    en: [
      "batch convert",
      "bulk convert images",
      "convert all to jpg",
      "convert many images"
    ]
  },
  howItWorks: {
    tr: "PNG, JPG, WebP, GIF, BMP ve AVIF dosyalarını karışık olarak bırakabilirsin; hepsi seçtiğin tek biçime çevrilir. Telefondan gelen karışık dosyaları bir sisteme yüklemeden önce standartlaştırmak için idealdir. Sonuçlar tek ZIP olarak inebilir.",
    en: "Drop PNG, JPG, WebP, GIF, BMP and AVIF files mixed together; all are converted to the one format you pick. Ideal for standardising a mixed batch from a phone before uploading it somewhere. Results can come down as one ZIP."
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

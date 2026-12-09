import { defineTool } from "@/core/define";

export default defineTool({
  id: "jpg-to-png",
  category: "image",
  icon: "convert",
  slug: {
    tr: "jpg-png-donustur",
    en: "jpg-to-png"
  },
  name: {
    tr: "JPG'den PNG'ye",
    en: "JPG to PNG"
  },
  summary: {
    tr: "JPG resimleri PNG biçimine çevir, tek tek ya da toplu",
    en: "Convert JPG images to PNG, one or many"
  },
  keywords: {
    tr: [
      "jpg png",
      "jpg to png",
      "jpg png çevir",
      "jpg dosyasını png yap"
    ],
    en: [
      "jpg to png",
      "convert jpg to png",
      "jpg png converter",
      "jpg 2 png"
    ]
  },
  howItWorks: {
    tr: "PNG kayıpsızdır: yeniden kaydettikçe kalite düşmez ve üzerine şeffaf katmanlar eklenebilir. Ekran görüntüsü, logo ve metin içeren görsellerde daha keskin kalır. Fotoğraflarda dosya büyür; bu yüzden yalnızca düzenlemeye devam edeceksen PNG'ye çevir.",
    en: "PNG is lossless: quality never drops when you re-save, and transparent layers can be added on top. Screenshots, logos and images with text stay crisper. Photos get bigger, so convert to PNG only when you will keep editing."
  },
  io: {
    accepts: [
      "image/jpeg"
    ],
    produces: [
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

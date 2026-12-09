import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-image-metadata",
  category: "image",
  icon: "eyeoff",
  slug: { tr: "resim-meta-verisi-sil", en: "remove-image-metadata" },
  name: { tr: "Resimden konum ve EXIF sil", en: "Remove image metadata" },
  summary: { tr: "Fotoğraftaki GPS konumu, kamera ve tarih bilgisini temizle", en: "Strip GPS location, camera and date data from photos" },
  keywords: { tr: ["exif sil", "konum sil", "gps", "gizlilik", "meta veri"], en: ["strip exif", "remove gps", "location", "privacy", "metadata"] },
  howItWorks: {
    tr: "Fotoğraf yalnızca piksellerinden yeniden oluşturulur; EXIF, GPS ve kamera bilgileri yeni dosyaya hiç yazılmaz. Paylaşmadan önce fotoğrafın nerede çekildiğini gizlemek için kullan.",
    en: "The photo is rebuilt from its pixels only, so EXIF, GPS and camera data are never written to the new file. Use it to hide where a photo was taken before you share it.",
  },
  io: { accepts: ["image/jpeg", "image/png", "image/webp"], produces: ["image/*"], multiple: true },
  chainable: true,
  worker: true,
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "sharpen-image",
  category: "image",
  icon: "zap",
  slug: {
    tr: "resmi-netlestir",
    en: "sharpen-image"
  },
  name: {
    tr: "Resmi netleştir",
    en: "Sharpen image"
  },
  summary: {
    tr: "Hafif bulanık fotoğraflarda ayrıntıları belirginleştir",
    en: "Bring out detail in slightly soft photos"
  },
  keywords: {
    tr: [
      "netleştir",
      "keskinleştir",
      "bulanık fotoğrafı düzelt",
      "unsharp mask"
    ],
    en: [
      "sharpen",
      "unsharp mask",
      "fix blurry photo",
      "crisp details"
    ]
  },
  howItWorks: {
    tr: "Fotoğrafçıların 'keskinlik maskesi' dediği yöntem: her piksel, bulanıklaştırılmış çevresinden biraz daha uzaklaştırılır ve kenarlar belirginleşir. Küçük yarıçap ince dokuyu, büyük yarıçap genel hatları güçlendirir. Fazlası beyaz hâlelere yol açar; önce/sonra ile kontrol et.",
    en: "The technique photographers call an unsharp mask: each pixel is pushed a little further from its blurred surroundings, so edges stand out. A small radius boosts fine texture, a larger one boosts outlines. Too much causes white halos, so check with the before/after view."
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

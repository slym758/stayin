import { defineTool } from "@/core/define";

export default defineTool({
  id: "grayscale-image",
  category: "image",
  icon: "contrast",
  slug: {
    tr: "resmi-siyah-beyaz-yap",
    en: "grayscale-image"
  },
  name: {
    tr: "Siyah-beyaz yap",
    en: "Grayscale image"
  },
  summary: {
    tr: "Fotoğrafı tek tıkla siyah-beyaza çevir",
    en: "Turn a photo black and white in one click"
  },
  keywords: {
    tr: [
      "siyah beyaz",
      "gri tonlama",
      "renksiz yap",
      "fotoğrafı siyah beyaz yapma"
    ],
    en: [
      "black and white",
      "grayscale",
      "desaturate",
      "remove colour"
    ]
  },
  howItWorks: {
    tr: "Her pikselin parlaklığı, insan gözünün renklere duyarlılığına göre ağırlıklandırılarak hesaplanır (yeşil en çok, mavi en az). Böylece gri ton, rengin gözde bıraktığı aydınlığa sadık kalır. Yoğunluğu düşürürsen renkler tamamen silinmez, yumuşakça solar.",
    en: "Each pixel's brightness is computed with weights that match how sensitive the eye is to each colour (green most, blue least), so the grey stays true to how light the colour looked. Lower the strength to fade the colours instead of removing them completely."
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

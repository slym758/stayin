import { defineTool } from "@/core/define";

export default defineTool({
  id: "pixelate-image",
  category: "image",
  icon: "grid3",
  slug: {
    tr: "pikselli-resim",
    en: "pixelate-image"
  },
  name: {
    tr: "Pikselli resim",
    en: "Pixelate image"
  },
  summary: {
    tr: "Bütün resme bloklu, retro piksel görünümü ver",
    en: "Give the whole image a blocky, retro pixel look"
  },
  keywords: {
    tr: [
      "pikselleştir",
      "piksel art",
      "mozaik",
      "8 bit görünüm"
    ],
    en: [
      "pixelate",
      "pixel art",
      "mosaic",
      "8 bit look"
    ]
  },
  howItWorks: {
    tr: "Resim seçtiğin boyutta karelere bölünür ve her kare kendi ortalama rengiyle düz olarak boyanır. Küçük değerler hafif bir mozaik, büyük değerler 8-bit oyun ekranlarını andıran iri pikseller verir. Yalnızca belirli bir bölgeyi gizlemek istersen 'Bulanıklaştır ve gizle' aracını kullan.",
    en: "The image is split into squares of the size you choose and each square is filled flat with its average colour. Small values give a gentle mosaic; large values give chunky pixels like an 8-bit game. To hide just one area, use the Blur & redact tool instead."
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

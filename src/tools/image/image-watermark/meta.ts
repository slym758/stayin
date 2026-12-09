import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-watermark",
  category: "image",
  icon: "droplet",
  slug: {
    tr: "resme-filigran-ekle",
    en: "watermark-image"
  },
  name: {
    tr: "Resme filigran ekle",
    en: "Watermark images"
  },
  summary: {
    tr: "Fotoğraflarına köşeye ya da bütün resme döşenmiş yazı filigranı ekle",
    en: "Add a text watermark in a corner or tiled across your photos"
  },
  keywords: {
    tr: [
      "filigran ekle",
      "resme logo yazı",
      "fotoğraf koruma",
      "watermark",
      "toplu filigran"
    ],
    en: [
      "watermark image",
      "add watermark",
      "protect photos",
      "batch watermark",
      "copyright text"
    ]
  },
  howItWorks: {
    tr: "Filigran yazını gir ve yerini seç: dokuz konumdan biri ya da bütün resme çapraz döşeme. Döşeme, yazının kırpılarak kaldırılmasını zorlaştırır. Opaklık, boyut, renk, yazı tipi ve açı ayarlanabilir; boyut resmin kısa kenarına göre hesaplandığı için toplu işlemde her fotoğrafta aynı görünür. Onlarca fotoğrafı tek seferde işaretleyip ZIP olarak indirebilirsin.",
    en: "Type your watermark and choose where it goes: one of nine spots or tiled diagonally across the whole image. Tiling makes it much harder to crop the mark away. Opacity, size, colour, font and angle are adjustable; size follows the image's shorter side, so it looks the same on every photo in a batch. Mark dozens of photos at once and download them as a ZIP."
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
  worker: true,
  featured: true
});

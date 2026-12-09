import { defineTool } from "@/core/define";

export default defineTool({
  id: "stitch-horizontal",
  category: "image",
  icon: "cols",
  slug: {
    tr: "resimleri-yan-yana-birlestir",
    en: "stitch-images-horizontally"
  },
  name: {
    tr: "Resimleri yan yana ekle",
    en: "Stitch images side by side"
  },
  summary: {
    tr: "Resimleri aynı yükseklikte yan yana tek şeritte birleştir",
    en: "Join images side by side at the same height in one strip"
  },
  keywords: {
    tr: [
      "yan yana birleştir",
      "önce sonra",
      "yatay birleştir",
      "panorama yap"
    ],
    en: [
      "side by side images",
      "before after",
      "horizontal stitch",
      "join horizontally"
    ]
  },
  howItWorks: {
    tr: "Resimler aynı yüksekliğe ölçeklenir ve soldan sağa tek bir şeritte birleştirilir. Önce/sonra karşılaştırmaları, ürün varyantları ve parça parça çekilmiş panoramalar için idealdir. Aralık ve arka plan rengi ayarlanabilir.",
    en: "Images are scaled to the same height and joined left to right in a single strip. Ideal for before/after comparisons, product variants and panoramas shot in pieces. Gap and background colour are adjustable."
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

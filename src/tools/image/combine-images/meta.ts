import { defineTool } from "@/core/define";

export default defineTool({
  id: "combine-images",
  category: "image",
  icon: "layers",
  slug: {
    tr: "resimleri-birlestir",
    en: "combine-images"
  },
  name: {
    tr: "Resimleri birleştir",
    en: "Combine images"
  },
  summary: {
    tr: "Birden çok resmi yan yana ya da alt alta tek resimde birleştir",
    en: "Join several images side by side or stacked into one"
  },
  keywords: {
    tr: [
      "resim birleştir",
      "fotoğraf birleştirme",
      "yan yana koy",
      "alt alta birleştir",
      "kolaj"
    ],
    en: [
      "combine images",
      "merge photos",
      "join images",
      "put images side by side",
      "stack images"
    ]
  },
  howItWorks: {
    tr: "Resimleri bırak, listeden sıralarını ayarla ve yönü seç. 'Kenarları eşitle' açıkken her resim aynı yüksekliğe (yan yana) ya da aynı genişliğe (alt alta) ölçeklenir, böylece temiz düz kenarlı bir şerit oluşur; kapalıyken resimler kendi boyutunda kalır ve hizalamayı sen seçersin. Aralık, arka plan rengi ya da saydam arka plan ayarlanabilir. Önce/sonra karşılaştırmaları, ürün görselleri ve tarif adımları için kullanışlıdır.",
    en: "Drop the images, set their order in the list and pick a direction. With 'Match edges' on, every image is scaled to the same height (side by side) or width (stacked) for a clean strip; off, images keep their size and you pick the alignment. Gap, background colour or a transparent background are adjustable. Handy for before/after shots, product images and recipe steps."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "batch-resize",
  category: "image",
  icon: "scaling",
  slug: {
    tr: "toplu-resim-boyutlandir",
    en: "batch-resize-images"
  },
  name: {
    tr: "Toplu resim boyutlandır",
    en: "Batch resize images"
  },
  summary: {
    tr: "Onlarca resmi aynı anda aynı ölçüye sığdır",
    en: "Fit dozens of images to the same size at once"
  },
  keywords: {
    tr: [
      "toplu boyutlandır",
      "çoklu resim boyutu",
      "resimleri küçült toplu"
    ],
    en: [
      "batch resize",
      "bulk resize images",
      "resize many images"
    ]
  },
  howItWorks: {
    tr: "Bütün resimleri birden bırak; her biri en-boy oranı korunarak seçtiğin kutuya sığdırılır, küçük olanlar büyütülmez. Sonuçları tek ZIP olarak indirebilirsin. Ürün kataloğu, blog yazısı ya da e-posta için onlarca fotoğrafı tek seferde hazırlamanın en hızlı yolu.",
    en: "Drop all your images at once; each is fitted into the box you choose with its aspect ratio kept, and small ones are never enlarged. Download the results as a single ZIP. The fastest way to prepare dozens of photos for a catalogue, a blog post or an email."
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

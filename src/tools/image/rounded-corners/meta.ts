import { defineTool } from "@/core/define";

export default defineTool({
  id: "rounded-corners",
  category: "image",
  icon: "corner",
  slug: {
    tr: "resim-kose-yuvarla",
    en: "rounded-corners"
  },
  name: {
    tr: "Köşeleri yuvarla",
    en: "Round the corners"
  },
  summary: {
    tr: "Resmin köşelerini yuvarlat, dışını saydam yap",
    en: "Round an image's corners and make the outside transparent"
  },
  keywords: {
    tr: [
      "köşe yuvarlama",
      "yuvarlak köşe",
      "rounded",
      "resim köşe"
    ],
    en: [
      "rounded corners",
      "round image corners",
      "border radius image"
    ]
  },
  howItWorks: {
    tr: "Yuvarlaklık, resmin kısa kenarının yüzdesi olarak ayarlanır; böylece farklı boyuttaki resimler aynı görünür. %50'de kare bir resim tam daireye dönüşür. Köşelerin dışı saydam kalacağı için sonuç her zaman PNG'dir; sunumlar, uygulama ekran görüntüleri ve profil kartları için uygundur.",
    en: "The radius is a percentage of the image's shorter side, so images of different sizes look the same. At 50% a square image becomes a full circle. The area outside the corners is transparent, so the result is always PNG; good for slides, app screenshots and profile cards."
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
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "film-grain",
  category: "image",
  icon: "sparkle",
  slug: {
    tr: "film-greni-ekle",
    en: "film-grain"
  },
  name: {
    tr: "Film greni ekle",
    en: "Add film grain"
  },
  summary: {
    tr: "Analog filmlerdeki doğal greni ve dokuyu ekle",
    en: "Add the natural grain and texture of analogue film"
  },
  keywords: {
    tr: [
      "gren",
      "film greni",
      "noise",
      "analog görünüm"
    ],
    en: [
      "film grain",
      "noise",
      "analog look",
      "texture"
    ]
  },
  howItWorks: {
    tr: "Her piksele küçük, rastgele parlaklık sapmaları eklenir. Aynı ayarlar her zaman aynı greni üretir, yani bir seri fotoğrafa uyguladığında doku tutarlı olur. Dijital fotoğrafların fazla pürüzsüz görüntüsünü kırar, yumuşak geçişlerdeki bantlaşmayı da gizler.",
    en: "Small random brightness changes are added to every pixel. The same settings always produce the same grain, so a set of photos gets a consistent texture. It breaks the too-clean digital look and also hides banding in smooth gradients."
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

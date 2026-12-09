import { defineTool } from "@/core/define";

export default defineTool({
  id: "circle-crop",
  category: "image",
  icon: "circle",
  slug: {
    tr: "yuvarlak-kirp",
    en: "circle-crop"
  },
  name: {
    tr: "Yuvarlak kırp",
    en: "Circle crop"
  },
  summary: {
    tr: "Profil fotoğrafı için resmi daire şeklinde kes",
    en: "Cut an image into a circle for profile pictures"
  },
  keywords: {
    tr: [
      "yuvarlak kırp",
      "daire kırp",
      "profil fotoğrafı yuvarlak",
      "avatar yap"
    ],
    en: [
      "circle crop",
      "round crop",
      "circular profile picture",
      "make avatar"
    ]
  },
  howItWorks: {
    tr: "Resmin ortasından en büyük kare alınır ve daire şeklinde kesilir; dışı saydam olur. İstersen dairenin çevresine istediğin renkte bir kenarlık ekleyebilirsin. Sonuç PNG'dir; Discord, Slack, forum ve CV'ler için hazır bir avatar elde edersin.",
    en: "The largest centred square is taken and cut into a circle; the outside becomes transparent. Optionally add a ring in any colour around it. The result is a PNG, a ready avatar for Discord, Slack, forums and CVs."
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

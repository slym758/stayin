import { defineTool } from "@/core/define";

export default defineTool({
  id: "gif-to-png",
  category: "image",
  icon: "convert",
  slug: {
    tr: "gif-png-donustur",
    en: "gif-to-png"
  },
  name: {
    tr: "GIF'ten PNG'ye",
    en: "GIF to PNG"
  },
  summary: {
    tr: "GIF resimleri PNG biçimine çevir, tek tek ya da toplu",
    en: "Convert GIF images to PNG, one or many"
  },
  keywords: {
    tr: [
      "gif png",
      "gif to png",
      "gif png çevir",
      "gif dosyasını png yap"
    ],
    en: [
      "gif to png",
      "convert gif to png",
      "gif png converter",
      "gif 2 png"
    ]
  },
  howItWorks: {
    tr: "GIF'in ilk karesi tam renk derinliğinde PNG olarak kaydedilir. Animasyonun bütün karelerini ayrı ayrı almak için 'GIF karelerini ayır' aracını kullan.",
    en: "The first frame of the GIF is saved as a full-colour PNG. To get every frame of an animation, use the GIF frame extractor."
  },
  io: {
    accepts: [
      "image/gif"
    ],
    produces: [
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

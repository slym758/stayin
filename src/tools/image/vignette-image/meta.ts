import { defineTool } from "@/core/define";

export default defineTool({
  id: "vignette-image",
  category: "image",
  icon: "focus",
  slug: {
    tr: "vinyet-efekti",
    en: "vignette-effect"
  },
  name: {
    tr: "Vinyet efekti",
    en: "Vignette effect"
  },
  summary: {
    tr: "Kenarları karartıp dikkati ortaya topla",
    en: "Darken the edges to pull attention to the centre"
  },
  keywords: {
    tr: [
      "vinyet",
      "kenar karartma",
      "portre efekti"
    ],
    en: [
      "vignette",
      "darken edges",
      "portrait effect"
    ]
  },
  howItWorks: {
    tr: "Merkezden uzaklaştıkça yumuşak bir eğriyle artan bir karartma uygulanır. Açık alan ayarı karartmanın nerede başlayacağını, koyuluk ise kenarlarda ne kadar kararacağını belirler. Portrelerde ve ürün fotoğraflarında gözün konuya gitmesini sağlar.",
    en: "A darkening that grows along a smooth curve as you move away from the centre. Clear area sets where it starts; darkness sets how dark the edges get. It keeps the eye on the subject in portraits and product shots."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "posterize-image",
  category: "image",
  icon: "layers",
  slug: {
    tr: "posterlestir",
    en: "posterize-image"
  },
  name: {
    tr: "Posterleştir",
    en: "Posterize image"
  },
  summary: {
    tr: "Renk sayısını azaltıp düz renkli poster görünümü ver",
    en: "Cut the number of colours for a flat poster look"
  },
  keywords: {
    tr: [
      "posterize",
      "renk azalt",
      "pop art",
      "düz renk"
    ],
    en: [
      "posterize",
      "reduce colors",
      "pop art",
      "flat colour"
    ]
  },
  howItWorks: {
    tr: "Her renk kanalı seçtiğin sayıda basamağa yuvarlanır. 2 seviye sert, grafik bir sonuç verir; 6–8 seviyede fotoğraf tanınır kalır ama yumuşak geçişler bantlara dönüşür. Serigrafi ya da sticker hazırlığında işe yarar.",
    en: "Each colour channel is rounded to the number of steps you choose. Two levels give a hard graphic result; at 6–8 levels the photo stays recognisable but smooth gradients turn into bands. Useful when preparing screen prints or stickers."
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

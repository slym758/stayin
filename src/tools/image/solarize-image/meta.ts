import { defineTool } from "@/core/define";

export default defineTool({
  id: "solarize-image",
  category: "image",
  icon: "sun",
  slug: {
    tr: "solarize-efekti",
    en: "solarize-image"
  },
  name: {
    tr: "Solarize efekti",
    en: "Solarize effect"
  },
  summary: {
    tr: "Açık tonları tersine çevirip gerçeküstü bir görünüm ver",
    en: "Invert the light tones for a surreal look"
  },
  keywords: {
    tr: [
      "solarize",
      "sabattier",
      "psikedelik",
      "gerçeküstü efekt"
    ],
    en: [
      "solarize",
      "sabattier",
      "psychedelic",
      "surreal effect"
    ]
  },
  howItWorks: {
    tr: "Karanlık odada baskı sırasında ışığa maruz kalan filmin taklidi: eşiğin üstündeki tonlar tersine döner, altındakiler olduğu gibi kalır. Sonuç, yarı negatif, metalik ve rüya gibi bir görüntüdür. Eşiği değiştirerek hangi tonların döneceğini seç.",
    en: "An imitation of film exposed to light while developing: tones above the cutoff are inverted, those below stay as they are. The result is half-negative, metallic and dreamlike. Move the cutoff to choose which tones flip."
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

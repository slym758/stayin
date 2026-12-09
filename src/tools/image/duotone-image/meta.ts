import { defineTool } from "@/core/define";

export default defineTool({
  id: "duotone-image",
  category: "image",
  icon: "swatch",
  slug: {
    tr: "cift-ton-efekti",
    en: "duotone-effect"
  },
  name: {
    tr: "Çift ton efekti",
    en: "Duotone effect"
  },
  summary: {
    tr: "Gölgeleri bir renge, ışıkları başka bir renge boya",
    en: "Paint shadows one colour and highlights another"
  },
  keywords: {
    tr: [
      "duotone",
      "çift renk",
      "iki tonlu fotoğraf",
      "poster efekti"
    ],
    en: [
      "duotone",
      "two tone",
      "two colour photo",
      "poster effect"
    ]
  },
  howItWorks: {
    tr: "Fotoğraf önce parlaklığa çevrilir, sonra en koyu noktalar gölge rengini, en açık noktalar ışık rengini alır; aradaki her ton bu ikisi arasında yumuşakça geçiş yapar. Afişlerde ve marka görsellerinde sık görülen bu görünüm için marka renklerini girmen yeterli.",
    en: "The photo is first reduced to brightness, then the darkest points take the shadow colour and the lightest the highlight colour, with every tone in between blended smoothly. Enter your brand colours for the look often seen on posters and campaigns."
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

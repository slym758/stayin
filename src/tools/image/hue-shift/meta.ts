import { defineTool } from "@/core/define";

export default defineTool({
  id: "hue-shift",
  category: "image",
  icon: "rainbow",
  slug: {
    tr: "renk-tonu-kaydir",
    en: "hue-shift"
  },
  name: {
    tr: "Renk tonu kaydır",
    en: "Hue shift"
  },
  summary: {
    tr: "Tüm renkleri renk çemberinde döndür",
    en: "Rotate every colour around the colour wheel"
  },
  keywords: {
    tr: [
      "ton kaydır",
      "renk değiştir",
      "hue",
      "renk çevir"
    ],
    en: [
      "hue shift",
      "change colours",
      "hue rotate",
      "recolor"
    ]
  },
  howItWorks: {
    tr: "Her renk, parlaklığı korunarak renk çemberinde seçtiğin açı kadar döndürülür: 120° kırmızıyı yeşile, yeşili maviye taşır. Bir ikonun ya da çizimin farklı renk varyasyonlarını hızla üretmek için idealdir.",
    en: "Every colour is turned around the colour wheel by the angle you choose while keeping its brightness: 120° moves red to green and green to blue. Ideal for quickly making colour variations of an icon or illustration."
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

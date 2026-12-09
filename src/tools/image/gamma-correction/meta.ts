import { defineTool } from "@/core/define";

export default defineTool({
  id: "gamma-correction",
  category: "image",
  icon: "sunmed",
  slug: {
    tr: "gama-duzeltme",
    en: "gamma-correction"
  },
  name: {
    tr: "Gama düzeltme",
    en: "Gamma correction"
  },
  summary: {
    tr: "Siyah ve beyazı bozmadan orta tonları aç ya da koyulaştır",
    en: "Brighten or darken midtones without clipping"
  },
  keywords: {
    tr: [
      "gama",
      "karanlık fotoğrafı aç",
      "orta ton",
      "pozlama düzelt"
    ],
    en: [
      "gamma",
      "brighten dark photo",
      "midtones",
      "fix exposure"
    ]
  },
  howItWorks: {
    tr: "Parlaklıktan farklı olarak gama, en koyu siyahı ve en açık beyazı yerinde bırakır, yalnızca aradaki tonları büker. Bu yüzden karanlık çıkmış bir fotoğrafı, gökyüzü patlamadan aydınlatmanın en güvenli yoludur. 1'in üstü açar, altı koyulaştırır.",
    en: "Unlike brightness, gamma leaves the deepest black and brightest white where they are and only bends the tones in between. That makes it the safest way to lift a dark photo without blowing out the sky. Above 1 brightens, below 1 darkens."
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

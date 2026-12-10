import { defineTool } from "@/core/define";

export default defineTool({
  id: "random-color",
  category: "utilities",
  icon: "palette",
  slug: {
    tr: "rastgele-renk-uret",
    en: "random-color-generator"
  },
  name: {
    tr: "Rastgele renk üretici",
    en: "Random color generator"
  },
  summary: {
    tr: "Pastel, canlı, koyu ya da gri rastgele renkler; HEX, RGB, HSL",
    en: "Random pastel, vivid, dark or gray colors in HEX, RGB, HSL"
  },
  keywords: {
    tr: [
      "rastgele renk",
      "renk paleti",
      "renk kodu"
    ],
    en: [
      "random color",
      "random hex color",
      "color generator"
    ]
  },
  howItWorks: {
    tr: "Renk tarzını ve adedini seç; her renk HEX, RGB ve HSL olarak gösterilir, tek tıkla kopyalanır. Pastel ve canlı modlar doygunluk ile açıklığı uygun aralıkta tutar, böylece sonuçlar kullanılabilir kalır.",
    en: "Choose a style and count; each color is shown in HEX, RGB and HSL and copies with one click. Pastel and vivid modes keep saturation and lightness in useful ranges so results stay usable."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

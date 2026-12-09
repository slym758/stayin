import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-color-blindness",
  category: "image",
  icon: "glasses",
  slug: {
    tr: "renk-korlugu-testi",
    en: "color-blindness-check"
  },
  name: {
    tr: "Renk körlüğü kontrolü",
    en: "Colour blindness check"
  },
  summary: {
    tr: "Grafiğini ya da tasarımını renk körlerinin gördüğü gibi gör",
    en: "See a chart or design the way colour-blind people do"
  },
  keywords: {
    tr: [
      "renk körlüğü",
      "erişilebilirlik",
      "daltonizm",
      "protanopi",
      "döteranopi"
    ],
    en: [
      "colour blindness",
      "color blind test",
      "accessibility",
      "protanopia",
      "deuteranopia"
    ]
  },
  howItWorks: {
    tr: "Bilimsel olarak doğrulanmış Machado (2009) modeli, ışık doğrusal renk uzayında uygulanır. 'Dördü birden' seçeneği her tür için ayrı bir resim üretir. Kırmızı ile yeşil çizgilerin ayırt edilemez hale geldiği grafikleri, yayınlamadan önce yakalamak için kullan; erkeklerin yaklaşık %8'i bir tür renk körlüğü yaşar.",
    en: "Uses the scientifically validated Machado (2009) model, applied in linear light. 'All four' makes a separate image for each type. Use it to catch charts where red and green lines become indistinguishable before you publish; about 8% of men have some form of colour blindness."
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

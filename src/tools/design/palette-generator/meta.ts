import { defineTool } from "@/core/define";

export default defineTool({
  id: "palette-generator",
  category: "design",
  icon: "dsPalette",
  slug: {
    tr: "renk-paleti-olustur",
    en: "color-palette-generator"
  },
  name: {
    tr: "Renk paleti oluştur",
    en: "Colour palette generator"
  },
  summary: {
    tr: "Renk uyumları ve 50–950 ton skalası; CSS, Tailwind, JSON",
    en: "Colour harmonies and a 50–950 tone scale as CSS, Tailwind or JSON"
  },
  keywords: {
    tr: [
      "renk uyumu",
      "palet oluşturucu",
      "tamamlayıcı renk"
    ],
    en: [
      "color palette generator",
      "color harmony",
      "tailwind color scale"
    ]
  },
  howItWorks: {
    tr: "Ana rengi seç ya da rastgele üret; tamamlayıcı, komşu, üçlü, bölünmüş, dörtlü ve tek renk uyumları çıkar. Aynı renkten 50–950 ton skalası da üretilir. Renge tıklayınca kopyalanır; paleti CSS değişkeni, Tailwind ya da JSON olarak al.",
    en: "Pick a base colour or a random one to get complementary, analogous, triadic, split, tetradic and monochrome harmonies, plus a 50–950 tone scale. Click a swatch to copy it; export as CSS variables, Tailwind or JSON."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

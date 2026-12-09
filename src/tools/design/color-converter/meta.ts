import { defineTool } from "@/core/define";

export default defineTool({
  id: "color-converter",
  category: "design",
  icon: "pipette",
  slug: { tr: "renk-donustur", en: "color-converter" },
  name: { tr: "Renk dönüştür ve kontrast", en: "Color converter and contrast" },
  summary: { tr: "HEX, RGB ve HSL arasında çevir, okunabilirlik kontrastını ölç", en: "Convert between HEX, RGB and HSL and check readability contrast" },
  keywords: { tr: ["hex rgb", "renk kodu", "hsl", "kontrast", "erişilebilirlik", "renk seçici"], en: ["hex to rgb", "color code", "hsl", "contrast checker", "wcag", "color picker"] },
  howItWorks: {
    tr: "Bir renk kodu yaz ya da seçiciden seç; tüm biçimler anında güncellenir. Kontrast, WCAG 2 formülüyle beyaz ve siyah metne karşı hesaplanır: 4.5 ve üzeri normal metin için yeterlidir.",
    en: "Type any color code or pick one and every format updates at once. Contrast is computed with the WCAG 2 formula against white and black text; 4.5 or more is enough for body text.",
  },
  io: { accepts: [], produces: [] },
  chainable: false,
});

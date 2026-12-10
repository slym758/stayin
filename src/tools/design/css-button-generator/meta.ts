import { defineTool } from "@/core/define";

export default defineTool({
  id: "css-button-generator",
  category: "design",
  icon: "dsButton",
  slug: {
    tr: "css-buton-olustur",
    en: "css-button-generator"
  },
  name: {
    tr: "CSS buton oluştur",
    en: "CSS button generator"
  },
  summary: {
    tr: "Renk, dolgu, köşe ve hover durumlarıyla buton kodu",
    en: "Button code with colours, padding, corners and hover states"
  },
  keywords: {
    tr: [
      "buton tasarla",
      "css button",
      "html buton stili"
    ],
    en: [
      "css button generator",
      "button style",
      "hover button css"
    ]
  },
  howItWorks: {
    tr: "Dolu, çerçeve, hap ve sade hazırlarından başla; renkleri, dolguyu, köşeyi, yazı boyutunu ve kalınlığı ayarla. Kod hover, active ve klavye odağı (focus-visible) durumlarını da içerir.",
    en: "Start from solid, outline, pill or ghost presets and adjust colours, padding, corners, font size and weight. The code includes hover, active and keyboard focus (focus-visible) states."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

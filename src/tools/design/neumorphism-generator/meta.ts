import { defineTool } from "@/core/define";

export default defineTool({
  id: "neumorphism-generator",
  category: "design",
  icon: "dsNeu",
  slug: {
    tr: "neumorfizm-css",
    en: "neumorphism-generator"
  },
  name: {
    tr: "Yumuşak kabartma (neumorphism)",
    en: "Neumorphism generator"
  },
  summary: {
    tr: "Arka plandan çıkan yumuşak gölgeli öğeler",
    en: "Soft, extruded elements that rise out of the background"
  },
  keywords: {
    tr: [
      "neumorphism",
      "soft ui",
      "kabartma efekti"
    ],
    en: [
      "neumorphism css",
      "soft ui generator",
      "neumorphic shadow"
    ]
  },
  howItWorks: {
    tr: "Bir renk seç; aynı rengin açık ve koyu tonlarıyla iki gölge oluşturulur. Düz, çukur, tümsek ve basılı biçimler arasında geç; mesafe, bulanıklık ve yoğunluğu ayarla.",
    en: "Pick a colour and two shadows are made from its lighter and darker tones. Switch between flat, concave, convex and pressed, and tune distance, blur and intensity."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

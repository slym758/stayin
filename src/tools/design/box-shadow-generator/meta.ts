import { defineTool } from "@/core/define";

export default defineTool({
  id: "box-shadow-generator",
  category: "design",
  icon: "dsShadow",
  slug: {
    tr: "css-golge-olustur",
    en: "box-shadow-generator"
  },
  name: {
    tr: "CSS gölge oluştur",
    en: "CSS box shadow generator"
  },
  summary: {
    tr: "Katmanlı box-shadow'u görerek ayarla, kodu kopyala",
    en: "Tune layered box-shadows visually and copy the code"
  },
  keywords: {
    tr: [
      "box shadow",
      "css gölge",
      "kutu gölgesi"
    ],
    en: [
      "box shadow css",
      "css shadow generator",
      "layered shadows"
    ]
  },
  howItWorks: {
    tr: "Yatay, dikey, bulanıklık, yayılma, renk ve opaklığı kaydırıcılarla ayarla; altı katmana kadar gölge üst üste koy. Hazır yumuşak, havada, keskin ve derin gölgelerden başlayabilirsin. Kod canlı güncellenir.",
    en: "Set offset, blur, spread, colour and opacity with sliders and stack up to six layers. Start from soft, floating, sharp or deep presets. The code updates live."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

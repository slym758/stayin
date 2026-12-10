import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-shadow-generator",
  category: "design",
  icon: "dsTextShadow",
  slug: {
    tr: "css-yazi-golgesi",
    en: "text-shadow-generator"
  },
  name: {
    tr: "Yazı gölgesi oluştur",
    en: "Text shadow generator"
  },
  summary: {
    tr: "Neon, retro, kontur gibi metin gölgeleri tasarla",
    en: "Design neon, retro, outline and other text shadows"
  },
  keywords: {
    tr: [
      "text shadow",
      "yazı gölgesi",
      "neon yazı css"
    ],
    en: [
      "text shadow css",
      "neon text effect",
      "outline text css"
    ]
  },
  howItWorks: {
    tr: "Kendi metnini yaz; gölgenin yönünü, bulanıklığını, rengini ve opaklığını ayarla. Neon, retro, kontur ve kabartma hazırlarıyla başlayabilirsin. Yazı ve arka plan rengini de değiştirip sonucu gör.",
    en: "Type your own text and set the shadow's direction, blur, colour and opacity. Start from neon, retro, outline and lifted presets, and change text and background colours to see the result."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

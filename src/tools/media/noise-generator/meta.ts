import { defineTool } from "@/core/define";

export default defineTool({
  id: "noise-generator",
  category: "media",
  icon: "meNoise",
  slug: {
    tr: "gurultu-uretici",
    en: "noise-generator"
  },
  name: {
    tr: "Beyaz, pembe, kahverengi gürültü",
    en: "White, pink and brown noise"
  },
  summary: {
    tr: "Odak ve uyku için arka plan gürültüsü",
    en: "Background noise for focus and sleep"
  },
  keywords: {
    tr: [
      "beyaz gürültü",
      "pembe gürültü",
      "uyku sesi"
    ],
    en: [
      "white noise",
      "pink noise",
      "brown noise"
    ]
  },
  howItWorks: {
    tr: "Gürültü türünü ve süresini seç; döngüde çalar ya da WAV olarak indirirsin. Beyaz gürültü tıslamaya, pembe yağmura, kahverengi şelaleye benzer.",
    en: "Pick a noise type and length; it loops while playing or downloads as WAV. White sounds like a hiss, pink like rain, brown like a waterfall."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

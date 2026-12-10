import { defineTool } from "@/core/define";

export default defineTool({
  id: "glassmorphism-generator",
  category: "design",
  icon: "dsGlass",
  slug: {
    tr: "cam-efekti-css",
    en: "glassmorphism-generator"
  },
  name: {
    tr: "Cam efekti (glassmorphism)",
    en: "Glassmorphism generator"
  },
  summary: {
    tr: "Buzlu cam görünümlü kartlar için backdrop-filter kodu",
    en: "backdrop-filter code for frosted glass cards"
  },
  keywords: {
    tr: [
      "buzlu cam css",
      "glassmorphism",
      "bulanık arka plan"
    ],
    en: [
      "glassmorphism css",
      "frosted glass",
      "backdrop filter"
    ]
  },
  howItWorks: {
    tr: "Bulanıklık, saydamlık, cam rengi, kenar parlaklığı ve doygunluğu ayarla; renkli bir arka plan üzerinde kartın nasıl göründüğünü canlı izle. Safari için -webkit- öneki de eklenir.",
    en: "Adjust blur, transparency, glass colour, edge highlight and saturation and watch the card live over a colourful background. The -webkit- prefix for Safari is included."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

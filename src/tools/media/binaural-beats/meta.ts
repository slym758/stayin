import { defineTool } from "@/core/define";

export default defineTool({
  id: "binaural-beats",
  category: "media",
  icon: "meBinaural",
  slug: {
    tr: "binaural-ses",
    en: "binaural-beats"
  },
  name: {
    tr: "Binaural ses",
    en: "Binaural beats"
  },
  summary: {
    tr: "Kulaklık için delta, teta, alfa, beta, gama vuruları",
    en: "Delta, theta, alpha, beta and gamma beats for headphones"
  },
  keywords: {
    tr: [
      "binaural beat",
      "odak müziği",
      "meditasyon sesi"
    ],
    en: [
      "binaural beats",
      "focus sound",
      "meditation tones"
    ]
  },
  howItWorks: {
    tr: "Sol ve sağ kulağa biraz farklı iki ton gider; aradaki fark seçtiğin vuru frekansıdır. Kulaklıkla dinlenmelidir. Rahatlama ya da odak için kullanılır, tıbbi etkisi kanıtlanmış değildir.",
    en: "Each ear gets a slightly different tone and the difference is the beat you choose. Use headphones. People use it for relaxation or focus; medical effects are not proven."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

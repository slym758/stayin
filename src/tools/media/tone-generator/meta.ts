import { defineTool } from "@/core/define";

export default defineTool({
  id: "tone-generator",
  category: "media",
  icon: "meTone",
  slug: {
    tr: "ton-uretici",
    en: "tone-generator"
  },
  name: {
    tr: "Ton üretici",
    en: "Tone generator"
  },
  summary: {
    tr: "20 Hz–20 kHz arası sinüs, kare, üçgen ve testere ton",
    en: "Sine, square, triangle and saw tones from 20 Hz to 20 kHz"
  },
  keywords: {
    tr: [
      "frekans üretici",
      "hz ses",
      "test tonu"
    ],
    en: [
      "tone generator",
      "frequency generator",
      "test tone"
    ]
  },
  howItWorks: {
    tr: "Frekansı ve dalga biçimini seç, çal ya da WAV olarak indir. En yakın nota adı da gösterilir. Hoparlör testi, enstrüman akordu ya da duyma sınırını denemek için.",
    en: "Choose a frequency and wave shape, play it or download it as WAV. The nearest note name is shown. For speaker tests, tuning or checking your hearing range."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

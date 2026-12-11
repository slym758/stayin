import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-filter",
  category: "media",
  icon: "mdFilter",
  slug: {
    tr: "ses-filtresi",
    en: "audio-low-high-pass-filter"
  },
  name: {
    tr: "Alçak/yüksek geçiren ses filtresi",
    en: "Low/high-pass audio filter"
  },
  summary: {
    tr: "Uğultuyu, rüzgârı ya da cızırtıyı azalt",
    en: "Cut rumble, wind noise or hiss"
  },
  keywords: {
    tr: [
      "ses filtresi",
      "uğultu giderme",
      "bas kesme"
    ],
    en: [
      "low pass filter",
      "high pass filter",
      "remove rumble"
    ]
  },
  howItWorks: {
    tr: "Filtre türünü ve kesim frekansını seç: yüksek geçiren filtre bu frekansın altındaki uğultu ve rüzgâr sesini, alçak geçiren üstündeki cızırtıyı kısar. İkinci dereceden (12 dB/oktav) filtre kullanılır; sonuç WAV olarak iner.",
    en: "Pick a filter and cutoff: high-pass trims rumble and wind below it, low-pass trims hiss above it. A second-order (12 dB/octave) filter is used and the result downloads as WAV."
  },
  io: {
    accepts: [
      "audio/*",
      "video/mp4",
      "video/webm"
    ],
    produces: [
      "audio/wav"
    ],
    multiple: true
  },
  chainable: true
});

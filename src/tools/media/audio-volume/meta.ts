import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-volume",
  category: "media",
  icon: "meVolume",
  slug: {
    tr: "ses-seviyesi-degistir",
    en: "change-audio-volume"
  },
  name: {
    tr: "Ses seviyesini değiştir",
    en: "Change audio volume"
  },
  summary: {
    tr: "Sesi desibelle yükselt ya da kıs",
    en: "Make audio louder or quieter in decibels"
  },
  keywords: {
    tr: [
      "sesi yükselt",
      "mp3 ses açma",
      "ses kısma"
    ],
    en: [
      "increase volume",
      "boost audio",
      "make audio louder"
    ]
  },
  howItWorks: {
    tr: "Kaydırıcıyla −24 ile +24 dB arasında seç; ses aynı oranda yükseltilip WAV olarak kaydedilir. +6 dB yaklaşık iki kat yüksek demektir. Taşan tepeler kırpılır; bozulma olmadan en yükseğe çıkmak için normalleştirmeyi kullan.",
    en: "Choose between −24 and +24 dB and the audio is scaled and saved as WAV. +6 dB is roughly twice as loud. Overflowing peaks are clipped; to get as loud as possible without distortion, use normalise."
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

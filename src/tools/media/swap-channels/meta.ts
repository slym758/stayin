import { defineTool } from "@/core/define";

export default defineTool({
  id: "swap-channels",
  category: "media",
  icon: "mdSwap",
  slug: {
    tr: "stereo-kanal-degistir",
    en: "swap-stereo-channels"
  },
  name: {
    tr: "Sol/sağ kanalı değiştir",
    en: "Swap stereo channels"
  },
  summary: {
    tr: "Ters bağlanmış stereo kaydı düzelt",
    en: "Fix a stereo recording with sides reversed"
  },
  keywords: {
    tr: [
      "sol sağ ses değiştir",
      "stereo ters",
      "kanal değiştir"
    ],
    en: [
      "swap left right audio",
      "swap stereo channels",
      "reverse stereo"
    ]
  },
  howItWorks: {
    tr: "Stereo dosyanın sol ve sağ kanalı yer değiştirir; ters takılmış mikrofonlarla ya da kablolarla yapılan kayıtları düzeltmek için. Tek kanallı dosyalar değişmez. Sonuç WAV olarak iner.",
    en: "The left and right channels of a stereo file trade places, fixing recordings made with mics or cables swapped. Mono files are unchanged. Downloads as WAV."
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

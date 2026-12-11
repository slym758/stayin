import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-loop",
  category: "media",
  icon: "mdLoop",
  slug: {
    tr: "sesi-dongule",
    en: "loop-audio"
  },
  name: {
    tr: "Sesi döngüye al",
    en: "Loop audio"
  },
  summary: {
    tr: "Bir sesi art arda istediğin kadar tekrarla",
    en: "Repeat a clip back to back as many times as you like"
  },
  keywords: {
    tr: [
      "ses tekrarla",
      "döngü müzik",
      "sesi uzat"
    ],
    en: [
      "loop audio",
      "repeat audio",
      "extend audio"
    ]
  },
  howItWorks: {
    tr: "Ses ya da videodan alınan sesi 2 ile 20 kez arka arkaya ekler; arka plan müziği, beat ya da ortam sesini uzatmak için. Sonuç tek bir WAV dosyasıdır.",
    en: "Plays the clip 2 to 20 times back to back in one file; for extending background music, beats or ambience. The result is a single WAV file."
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

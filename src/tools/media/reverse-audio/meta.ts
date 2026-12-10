import { defineTool } from "@/core/define";

export default defineTool({
  id: "reverse-audio",
  category: "media",
  icon: "meReverse",
  slug: {
    tr: "sesi-tersine-cevir",
    en: "reverse-audio"
  },
  name: {
    tr: "Sesi tersten çal",
    en: "Reverse audio"
  },
  summary: {
    tr: "Kaydı sondan başa çevir",
    en: "Play a recording backwards"
  },
  keywords: {
    tr: [
      "ters ses",
      "geri çalma",
      "ses ters çevirme"
    ],
    en: [
      "reverse sound",
      "play backwards",
      "backwards audio"
    ]
  },
  howItWorks: {
    tr: "Ses dosyasını bırak; örnekler sondan başa dizilip WAV olarak kaydedilir. Efekt, gizli mesaj ya da eğlence için.",
    en: "Drop an audio file and its samples are flipped end to start and saved as WAV. For effects, hidden messages or fun."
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

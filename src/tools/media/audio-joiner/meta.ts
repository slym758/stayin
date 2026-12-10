import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-joiner",
  category: "media",
  icon: "meJoin",
  slug: {
    tr: "ses-birlestir",
    en: "audio-joiner"
  },
  name: {
    tr: "Ses dosyalarını birleştir",
    en: "Join audio files"
  },
  summary: {
    tr: "Birden çok kaydı sırayla tek dosya yap",
    en: "Combine several recordings into one file"
  },
  keywords: {
    tr: [
      "mp3 birleştir",
      "şarkı birleştir",
      "ses ekle"
    ],
    en: [
      "merge audio",
      "join mp3",
      "combine audio files"
    ]
  },
  howItWorks: {
    tr: "Dosyaları bırak ve sırasını oklarla ayarla; hepsi arka arkaya eklenip tek WAV dosyası olur. İstersen aralarına sessizlik koy. Mono ve stereo dosyalar karışık olabilir.",
    en: "Drop files and set the order with the arrows; they are joined end to end into one WAV. Add silence between them if you like. Mono and stereo files can be mixed."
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

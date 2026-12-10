import { defineTool } from "@/core/define";

export default defineTool({
  id: "stereo-to-mono",
  category: "media",
  icon: "meMono",
  slug: {
    tr: "stereo-mono-cevir",
    en: "stereo-to-mono"
  },
  name: {
    tr: "Stereo'yu mono'ya çevir",
    en: "Stereo to mono"
  },
  summary: {
    tr: "Sol ve sağ kanalı tek kanalda birleştir",
    en: "Mix left and right channels into one"
  },
  keywords: {
    tr: [
      "mono ses",
      "tek kanal",
      "kanal birleştir"
    ],
    en: [
      "convert to mono",
      "mono audio",
      "merge channels"
    ]
  },
  howItWorks: {
    tr: "Bütün kanalların ortalaması alınarak tek kanallı WAV oluşturulur. Dosya yarı boyuta iner; tek kulaklıkla dinlerken ya da podcast için kullanışlıdır.",
    en: "All channels are averaged into a single-channel WAV, halving the size. Useful for podcasts or listening with one earbud."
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

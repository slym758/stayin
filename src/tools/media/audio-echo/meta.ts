import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-echo",
  category: "media",
  icon: "mdEcho",
  slug: {
    tr: "sese-yanki-ekle",
    en: "add-echo-to-audio"
  },
  name: {
    tr: "Sese yankı ekle",
    en: "Add echo to audio"
  },
  summary: {
    tr: "Gecikme ve geri besleme ayarlı yankı efekti",
    en: "Echo effect with adjustable delay and feedback"
  },
  keywords: {
    tr: [
      "yankı efekti",
      "ses efekti",
      "eko ekle"
    ],
    en: [
      "echo effect",
      "add echo",
      "audio delay effect"
    ]
  },
  howItWorks: {
    tr: "Ses ya da video dosyasını bırak; gecikme süresini ve her yankının ne kadar sessizleşeceğini ayarla. Yankı kuyruğu kesilmesin diye dosya uzatılır, taşma olursa ses dengelenir. Sonuç WAV olarak iner.",
    en: "Drop an audio or video file and set the delay and how much quieter each repeat gets. The file is extended so the tail isn't cut, and levels are kept from clipping. Downloads as WAV."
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

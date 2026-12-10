import { defineTool } from "@/core/define";

export default defineTool({
  id: "normalize-audio",
  category: "media",
  icon: "meNormalize",
  slug: {
    tr: "ses-normallestir",
    en: "normalize-audio"
  },
  name: {
    tr: "Sesi normalleştir",
    en: "Normalize audio"
  },
  summary: {
    tr: "En yüksek noktayı hedef seviyeye getir",
    en: "Bring the loudest point to a target level"
  },
  keywords: {
    tr: [
      "ses dengele",
      "ses yüksekliği eşitle",
      "kayıt sesi düşük"
    ],
    en: [
      "normalize volume",
      "peak normalize",
      "audio too quiet"
    ]
  },
  howItWorks: {
    tr: "Kaydın en yüksek tepesi bulunur ve bütün ses, bu tepe seçtiğin seviyeye (ör. −1 dBFS) ulaşacak şekilde aynı oranda ölçeklenir. Kısık kayıtlar bozulmadan yükselir. Birden çok dosya verirsen her biri ayrı işlenir.",
    en: "The loudest peak is found and the whole recording is scaled so that peak lands on your target (e.g. −1 dBFS). Quiet recordings get louder without distortion. Several files are processed one by one."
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

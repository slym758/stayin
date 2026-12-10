import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-silence",
  category: "media",
  icon: "meSilence",
  slug: {
    tr: "sessizlikleri-sil",
    en: "remove-silence"
  },
  name: {
    tr: "Sessiz bölümleri sil",
    en: "Remove silence"
  },
  summary: {
    tr: "Kayıttaki uzun boşlukları otomatik kes",
    en: "Cut long pauses out of recordings"
  },
  keywords: {
    tr: [
      "boşlukları kes",
      "sessizlik kaldır",
      "podcast düzenle"
    ],
    en: [
      "remove silence",
      "cut pauses",
      "trim silence"
    ]
  },
  howItWorks: {
    tr: "Eşiğin altında kalan ve belirlediğin süreden uzun bölümler bulunup çıkarılır; kesik duyulmasın diye kenarlarda kısa bir pay bırakılır. Ders, toplantı ve sesli not kayıtlarını kısaltmak için.",
    en: "Stretches below the threshold and longer than your minimum are cut out, keeping a short margin so it does not sound chopped. Shortens lectures, meetings and voice notes."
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

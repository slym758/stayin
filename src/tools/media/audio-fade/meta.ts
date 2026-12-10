import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-fade",
  category: "media",
  icon: "meFade",
  slug: {
    tr: "sese-gecis-ekle",
    en: "audio-fade-in-out"
  },
  name: {
    tr: "Sese giriş/çıkış efekti",
    en: "Audio fade in and out"
  },
  summary: {
    tr: "Başını yavaşça aç, sonunu yavaşça kapat",
    en: "Ease the start in and the end out"
  },
  keywords: {
    tr: [
      "ses fade",
      "yavaş açılış",
      "ses kısılarak bitsin"
    ],
    en: [
      "fade in",
      "fade out",
      "audio fade"
    ]
  },
  howItWorks: {
    tr: "Giriş ve çıkış sürelerini saniye olarak seç; ses başta sıfırdan yükselir, sonda sıfıra iner. Doğal eğri kulağa daha yumuşak gelir. Zil sesi ve video müziği için.",
    en: "Choose fade-in and fade-out seconds; the audio rises from silence at the start and falls to silence at the end. The natural curve sounds smoother. For ringtones and video music."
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

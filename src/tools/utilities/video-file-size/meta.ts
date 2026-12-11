import { defineTool } from "@/core/define";

export default defineTool({
  id: "video-file-size",
  category: "utilities",
  icon: "utVideoSize",
  slug: {
    tr: "video-dosya-boyutu-hesapla",
    en: "video-file-size-calculator"
  },
  name: {
    tr: "Video dosya boyutu hesaplayıcı",
    en: "Video file size calculator"
  },
  summary: {
    tr: "Süre ve bit hızından video kaç MB tutar",
    en: "How big a video is from duration and bitrate"
  },
  keywords: {
    tr: [
      "video boyutu",
      "bitrate hesaplama",
      "video kaç mb"
    ],
    en: [
      "video file size",
      "bitrate calculator",
      "video size estimate"
    ]
  },
  howItWorks: {
    tr: "Videonun süresini, video ve ses bit hızını gir; dosyanın yaklaşık boyutu ve dakika başına MB hesaplanır. 720p'den 4K'ya yaygın bit hızları referans olarak listelenir. Kayıt alanı ve yükleme planı için.",
    en: "Enter duration plus video and audio bitrate to get the approximate file size and MB per minute, with common bitrates from 720p to 4K for reference. For planning storage and uploads."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

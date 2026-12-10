import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-speed",
  category: "media",
  icon: "meSpeed",
  slug: {
    tr: "ses-hizini-degistir",
    en: "change-audio-speed"
  },
  name: {
    tr: "Ses hızını değiştir",
    en: "Change audio speed"
  },
  summary: {
    tr: "Kaydı hızlandır ya da yavaşlat",
    en: "Speed up or slow down a recording"
  },
  keywords: {
    tr: [
      "ses hızlandır",
      "yavaş çekim ses",
      "nightcore"
    ],
    en: [
      "speed up audio",
      "slow down audio",
      "nightcore"
    ]
  },
  howItWorks: {
    tr: "0,5× ile 2× arasında hız seç; ses kaset gibi yeniden örneklenir, yani hızlanınca incelir, yavaşlayınca kalınlaşır. Nightcore ya da yavaşlatılmış şarkı efektleri için.",
    en: "Pick a speed from 0.5× to 2×; audio is resampled like tape, so faster sounds higher and slower sounds deeper. For nightcore or slowed-down effects."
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

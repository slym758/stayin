import { defineTool } from "@/core/define";

export default defineTool({
  id: "reading-time",
  category: "text",
  icon: "timer",
  slug: {
    tr: "okuma-suresi-hesapla",
    en: "reading-time-calculator"
  },
  name: {
    tr: "Okuma süresi hesapla",
    en: "Reading time calculator"
  },
  summary: {
    tr: "Metnin okunma ve sesli anlatılma süresini tahmin et",
    en: "Estimate how long text takes to read and to say aloud"
  },
  keywords: {
    tr: [
      "okuma süresi",
      "konuşma süresi",
      "sunum süresi",
      "kaç dakikada okunur"
    ],
    en: [
      "reading time",
      "speaking time",
      "speech length",
      "how long to read"
    ]
  },
  howItWorks: {
    tr: "Okuma süresi dakikada 230, konuşma süresi dakikada 140 kelimeyle hesaplanır; bunlar yetişkinlerin ortalama hızlarıdır. Blog yazılarına 'okuma süresi' eklemek, sunum ya da video metninin ne kadar süreceğini görmek için.",
    en: "Reading time uses 230 words a minute and speaking time 140, typical adult averages. Add a 'reading time' to blog posts or see how long a talk or video script will run."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown"
    ],
    produces: []
  },
  chainable: false
});

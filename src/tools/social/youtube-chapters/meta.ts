import { defineTool } from "@/core/define";

export default defineTool({
  id: "youtube-chapters",
  category: "social",
  icon: "soChapters",
  slug: {
    tr: "youtube-bolum-olustur",
    en: "youtube-chapters-generator"
  },
  name: {
    tr: "YouTube bölüm (chapter) denetleyici",
    en: "YouTube chapters checker"
  },
  summary: {
    tr: "Zaman damgalarını YouTube'un göstereceği biçime getir",
    en: "Format timestamps so YouTube shows chapters"
  },
  keywords: {
    tr: [
      "youtube bölümleri",
      "zaman damgası",
      "youtube chapter"
    ],
    en: [
      "youtube chapters",
      "video timestamps",
      "chapter markers"
    ]
  },
  howItWorks: {
    tr: "Zaman damgalı başlık listeni yapıştır; satırlar sıralanır, eksikse 00:00 başlangıcı eklenir ve süreler aynı biçime getirilir. YouTube'un bölümleri göstermesi için gereken kurallar (00:00 ile başlama, en az 3 bölüm, her biri en az 10 saniye) denetlenir ve sorunlar listelenir.",
    en: "Paste your list of timestamped titles; lines are sorted, a 00:00 start is added if missing and times formatted consistently. YouTube's chapter rules (start at 00:00, at least 3 chapters, each at least 10 seconds) are checked and problems listed."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "unicode-inspector",
  category: "developer",
  icon: "search",
  slug: {
    tr: "unicode-karakter-incele",
    en: "unicode-character-inspector"
  },
  name: {
    tr: "Unicode karakter inceleyici",
    en: "Unicode character inspector"
  },
  summary: {
    tr: "Her karakterin kod noktası, UTF-8/16 baytları ve türü",
    en: "Code point, UTF-8/16 bytes and type of every character"
  },
  keywords: {
    tr: [
      "karakter incele",
      "unicode bilgi",
      "gizli karakter"
    ],
    en: [
      "unicode inspector",
      "character info",
      "utf-8 bytes"
    ]
  },
  howItWorks: {
    tr: "Metindeki her karakter için kod noktası, UTF-8 ve UTF-16 baytları ile Unicode türü (harf, rakam, boşluk, birleşik işaret, görünmez biçim karakteri…) listelenir. Görünmez karakterler [200B] gibi gösterilir. Kodlama hatalarını ve aynı görünen ama farklı karakterleri yakalamak için.",
    en: "For every character you get its code point, UTF-8 and UTF-16 bytes and Unicode type (letter, digit, space, combining mark, invisible format character…). Invisible characters show as [200B]. Catches encoding bugs and characters that look the same but aren't."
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

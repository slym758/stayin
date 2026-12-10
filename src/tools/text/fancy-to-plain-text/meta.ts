import { defineTool } from "@/core/define";

export default defineTool({
  id: "fancy-to-plain-text",
  category: "text",
  icon: "fancy",
  slug: {
    tr: "suslu-yaziyi-duz-yaziya-cevir",
    en: "fancy-text-to-plain"
  },
  name: {
    tr: "Süslü yazıyı düz yazıya çevir",
    en: "Fancy text to plain text"
  },
  summary: {
    tr: "𝐊𝐚𝐥ı𝐧, 𝓮𝓵 𝔂𝓪𝔃ı𝓼ı ve Ⓑⓤⓑⓑⓛⓔ harfleri normal harflere döndür",
    en: "Turn 𝐛𝐨𝐥𝐝, 𝓼𝓬𝓻𝓲𝓹𝓽 and Ⓑⓤⓑⓑⓛⓔ letters back into normal ones"
  },
  keywords: {
    tr: [
      "süslü yazı düzelt",
      "unicode harf normal",
      "fancy text çöz"
    ],
    en: [
      "fancy text to plain",
      "unicode to normal text",
      "unfancy text"
    ]
  },
  howItWorks: {
    tr: "Matematik alfabesi harfleri, daire/kare içi harfler, küçük büyük harfler, ters yazı ve üstü çizili gibi birleşik işaretler normal harflere çevrilir. Sosyal medyadan kopyalanan ve aranamayan, ekran okuyucuların okuyamadığı metinleri düzeltmek için.",
    en: "Math-alphabet letters, circled and squared letters, small caps, upside-down text and combining marks like strikethrough are turned into normal letters. Fixes text copied from social media that cannot be searched or read by screen readers."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

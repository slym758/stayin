import { defineTool } from "@/core/define";

export default defineTool({
  id: "letter-frequency",
  category: "text",
  icon: "txLetters",
  slug: {
    tr: "harf-sikligi",
    en: "letter-frequency-counter"
  },
  name: {
    tr: "Harf sıklığı",
    en: "Letter frequency counter"
  },
  summary: {
    tr: "Metinde hangi harf kaç kez geçiyor",
    en: "How often each letter appears in a text"
  },
  keywords: {
    tr: [
      "harf sayma",
      "harf frekansı",
      "en çok kullanılan harf"
    ],
    en: [
      "letter frequency",
      "character frequency",
      "count letters"
    ]
  },
  howItWorks: {
    tr: "Metindeki her harfin kaç kez geçtiği ve yüzdesi çoktan aza listelenir. Büyük/küçük harf ayrı sayılabilir; istersen rakam ve işaretler de eklenir. Şifre çözme bulmacaları ve dil çalışmaları için.",
    en: "Lists how often each letter appears and its share, most common first. Case can be counted separately and digits and symbols included. For cipher puzzles and language study."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "duplicate-word-finder",
  category: "text",
  icon: "repeat",
  slug: {
    tr: "tekrar-eden-kelimeleri-bul",
    en: "duplicate-word-finder"
  },
  name: {
    tr: "Tekrar eden kelimeleri bul",
    en: "Duplicate word finder"
  },
  summary: {
    tr: "Fazla kullanılan kelimeleri ve 've ve' gibi hataları bul",
    en: "Find overused words and slips like “the the”"
  },
  keywords: {
    tr: [
      "tekrar eden kelime",
      "kelime sıklığı",
      "aynı kelime",
      "yazım kontrolü"
    ],
    en: [
      "duplicate words",
      "word frequency",
      "overused words",
      "repeated words"
    ]
  },
  howItWorks: {
    tr: "İki bölüm üretir: art arda yanlışlıkla iki kez yazılmış kelimeler ('çok çok' gibi) ve metinde en sık geçen kelimeler, kaç kez kullanıldıklarıyla. 've, bir, için' gibi dolgu kelimeleri isteğe bağlı olarak atlanır. Yazını sadeleştirmek ve tekrarları çeşitlendirmek için.",
    en: "Produces two parts: words accidentally typed twice in a row ('the the') and the most frequent words with their counts. Filler words like 'the, and, of' can be skipped. Use it to tighten writing and vary repetition."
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

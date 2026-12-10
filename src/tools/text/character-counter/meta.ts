import { defineTool } from "@/core/define";

export default defineTool({
  id: "character-counter",
  category: "text",
  icon: "count",
  slug: {
    tr: "karakter-sayaci",
    en: "character-counter"
  },
  name: {
    tr: "Karakter sayacı",
    en: "Character counter"
  },
  summary: {
    tr: "Boşluklu ve boşluksuz karakter, kelime ve bayt sayısı",
    en: "Characters with and without spaces, words and bytes"
  },
  keywords: {
    tr: [
      "karakter sayısı",
      "karakter say",
      "harf sayacı",
      "kaç karakter"
    ],
    en: [
      "character counter",
      "count characters",
      "letter count",
      "char count"
    ]
  },
  howItWorks: {
    tr: "Yazdıkça boşluklu ve boşluksuz karakter sayısı, kelime ve UTF-8 bayt sayısı güncellenir. Emoji ve birleşik harfler, gözün gördüğü gibi tek karakter sayılır. Meta açıklamaları, SMS, form alanları ve sınırlı alanlar için; sosyal medya sınırları için 'Gönderi karakter sayacı'na bak.",
    en: "Characters with and without spaces, words and UTF-8 bytes update as you type. Emoji and combined letters count as one character, as your eye sees them. For meta descriptions, SMS, form fields and other limited boxes; for social limits see the post character counter."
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

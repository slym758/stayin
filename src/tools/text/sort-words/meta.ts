import { defineTool } from "@/core/define";

export default defineTool({
  id: "sort-words",
  category: "text",
  icon: "txSortW",
  slug: {
    tr: "kelimeleri-sirala",
    en: "sort-words"
  },
  name: {
    tr: "Kelimeleri sırala",
    en: "Sort words"
  },
  summary: {
    tr: "Satırdaki kelimeleri alfabetik ya da uzunluğa göre diz",
    en: "Order the words in a line alphabetically or by length"
  },
  keywords: {
    tr: [
      "kelime sıralama",
      "alfabetik sıralama",
      "kelimeleri a-z"
    ],
    en: [
      "sort words",
      "alphabetize words",
      "order words"
    ]
  },
  howItWorks: {
    tr: "Her satırdaki kelimeler A'dan Z'ye, Z'den A'ya ya da uzunluğa göre sıralanır; Türkçe alfabe sırası (c, ç, d…) doğru uygulanır. İstersen tekrar eden kelimeler kaldırılır.",
    en: "Words in each line are sorted A→Z, Z→A or by length using proper language-aware ordering (Turkish ç after c). Duplicates can be removed."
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

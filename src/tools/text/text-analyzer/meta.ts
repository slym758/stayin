import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-analyzer",
  category: "text",
  icon: "analyze",
  slug: {
    tr: "metin-analizi",
    en: "text-analyzer"
  },
  name: {
    tr: "Metin analizi",
    en: "Text analyzer"
  },
  summary: {
    tr: "Kelime çeşitliliği, ortalama uzunluklar ve bütün istatistikler",
    en: "Word variety, average lengths and every statistic"
  },
  keywords: {
    tr: [
      "metin analizi",
      "kelime çeşitliliği",
      "metin istatistik"
    ],
    en: [
      "text analyzer",
      "text statistics",
      "vocabulary analysis"
    ]
  },
  howItWorks: {
    tr: "Kelime, farklı kelime, ortalama kelime ve cümle uzunluğu öne çıkarılır; altta karakter, bayt, paragraf, satır, okuma ve konuşma süresi dahil on altı istatistik var. Farklı kelime oranı kelime dağarcığının zenginliğini, ortalama uzunluklar okunabilirliği gösterir.",
    en: "Words, unique words and average word and sentence length are highlighted; below are sixteen statistics including characters, bytes, paragraphs, lines and reading and speaking time. The unique-word ratio shows vocabulary range and the averages hint at readability."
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

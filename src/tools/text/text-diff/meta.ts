import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-diff",
  category: "text",
  icon: "diff",
  slug: {
    tr: "metin-karsilastir",
    en: "text-diff"
  },
  name: {
    tr: "Metin karşılaştır",
    en: "Text compare (diff)"
  },
  summary: {
    tr: "İki metin arasındaki farkları renkli olarak gör",
    en: "See the differences between two texts in colour"
  },
  keywords: {
    tr: [
      "metin karşılaştır",
      "fark bul",
      "iki metni karşılaştır",
      "diff"
    ],
    en: [
      "text diff",
      "compare text",
      "find differences",
      "text compare"
    ]
  },
  howItWorks: {
    tr: "Eski ve yeni metni yan yana yapıştır; eklenenler yeşil, silinenler kırmızı ve üstü çizili gösterilir. Karşılaştırmayı satır, kelime ya da karakter düzeyinde yapabilir, büyük/küçük harf ve boşluk farklarını yok sayabilirsin. Git'in de kullandığı Myers algoritmasıyla en kısa fark bulunur; sonuç +/− biçiminde kopyalanabilir.",
    en: "Paste the old and new text side by side; additions show in green, deletions in red with a strike-through. Compare by line, word or character and ignore case or whitespace differences. The shortest difference is found with the Myers algorithm (the one Git uses), and the result copies in +/− form."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown"
    ],
    produces: []
  },
  chainable: false,
  featured: true
});

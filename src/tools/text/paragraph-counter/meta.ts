import { defineTool } from "@/core/define";

export default defineTool({
  id: "paragraph-counter",
  category: "text",
  icon: "count",
  slug: {
    tr: "paragraf-sayaci",
    en: "paragraph-counter"
  },
  name: {
    tr: "Paragraf sayacı",
    en: "Paragraph counter"
  },
  summary: {
    tr: "Paragraf, kelime ve cümle sayısı",
    en: "Paragraphs, words and sentences"
  },
  keywords: {
    tr: [
      "paragraf sayısı",
      "paragraf say"
    ],
    en: [
      "paragraph counter",
      "count paragraphs"
    ]
  },
  howItWorks: {
    tr: "Boş satırla ayrılmış her metin bloğu bir paragraf sayılır. Ödev ve makale yönergelerindeki paragraf sınırlarına uyup uymadığını görmek için; ayrıntılı istatistikler alttaki bölümde.",
    en: "Each block of text separated by a blank line counts as a paragraph. Check essay and article guidelines on paragraph counts; detailed statistics are in the section below."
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

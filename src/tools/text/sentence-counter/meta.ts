import { defineTool } from "@/core/define";

export default defineTool({
  id: "sentence-counter",
  category: "text",
  icon: "count",
  slug: {
    tr: "cumle-sayaci",
    en: "sentence-counter"
  },
  name: {
    tr: "Cümle sayacı",
    en: "Sentence counter"
  },
  summary: {
    tr: "Cümle sayısı, ortalama ve en uzun cümle uzunluğu",
    en: "Sentence count, average and longest sentence length"
  },
  keywords: {
    tr: [
      "cümle sayısı",
      "cümle say",
      "cümle uzunluğu"
    ],
    en: [
      "sentence counter",
      "count sentences",
      "sentence length"
    ]
  },
  howItWorks: {
    tr: "Cümleler dilin kurallarına göre ayrılır (kısaltmalar ve ondalıklı sayılar yanlışlıkla bölünmez). Ortalama cümle uzunluğu okunabilirliğin iyi bir göstergesidir: 20 kelimenin üstündeki cümleleri bölmeyi düşünebilirsin.",
    en: "Sentences are split by the language's rules (abbreviations and decimals don't cause false breaks). Average sentence length is a good readability signal: consider splitting sentences over about 20 words."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-numbers",
  category: "text",
  icon: "numbers",
  slug: {
    tr: "metinden-sayi-cikar",
    en: "extract-numbers"
  },
  name: {
    tr: "Metinden sayıları çıkar",
    en: "Extract numbers"
  },
  summary: {
    tr: "Metindeki bütün sayıları liste halinde al",
    en: "Pull every number out of text as a list"
  },
  keywords: {
    tr: [
      "sayı çıkar",
      "rakamları ayıkla",
      "metinden sayı"
    ],
    en: [
      "extract numbers",
      "number extractor",
      "get numbers from text"
    ]
  },
  howItWorks: {
    tr: "Tam sayılar bulunur; istersen ondalıklı (12,5 ya da 12.5) ve eksi sayılar da tanınır. Her sayı ayrı satıra yazılır, böylece hesap tablosuna yapıştırabilir ya da istatistik araçlarına gönderebilirsin.",
    en: "Whole numbers are found; decimals (12.5 or 12,5) and negatives can be included. Each number goes on its own line so you can paste into a spreadsheet or send it to the statistics tools."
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

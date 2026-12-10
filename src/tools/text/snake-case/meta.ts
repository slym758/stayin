import { defineTool } from "@/core/define";

export default defineTool({
  id: "snake-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "snake-case-cevir",
    en: "snake-case"
  },
  name: {
    tr: "snake_case'e çevir",
    en: "snake_case converter"
  },
  summary: {
    tr: "Metni snake_case biçimine çevir",
    en: "Convert text to snake_case"
  },
  keywords: {
    tr: [
      "snake case",
      "alt çizgili",
      "veritabanı sütun adı"
    ],
    en: [
      "snake case",
      "underscore case",
      "column names"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Python değişkenleri ve veritabanı sütunları için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For Python variables and database columns. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

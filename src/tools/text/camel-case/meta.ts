import { defineTool } from "@/core/define";

export default defineTool({
  id: "camel-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "camelcase-cevir",
    en: "camel-case"
  },
  name: {
    tr: "camelCase'e çevir",
    en: "camelCase converter"
  },
  summary: {
    tr: "Metni camelCase biçimine çevir",
    en: "Convert text to camelCase"
  },
  keywords: {
    tr: [
      "camelcase",
      "değişken adı",
      "camel case çevir"
    ],
    en: [
      "camelcase",
      "camel case converter",
      "variable name"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. JavaScript ve Java değişken adları için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For JavaScript and Java variable names. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

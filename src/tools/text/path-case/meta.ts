import { defineTool } from "@/core/define";

export default defineTool({
  id: "path-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "path-case-cevir",
    en: "path-case"
  },
  name: {
    tr: "path/case'e çevir",
    en: "path/case converter"
  },
  summary: {
    tr: "Metni path/case biçimine çevir",
    en: "Convert text to path/case"
  },
  keywords: {
    tr: [
      "yol biçimi",
      "path case",
      "klasör yolu"
    ],
    en: [
      "path case",
      "slash case",
      "folder path"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Klasör yolları ve rota adları için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For folder paths and route names. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

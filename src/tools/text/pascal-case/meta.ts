import { defineTool } from "@/core/define";

export default defineTool({
  id: "pascal-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "pascalcase-cevir",
    en: "pascal-case"
  },
  name: {
    tr: "PascalCase'e çevir",
    en: "PascalCase converter"
  },
  summary: {
    tr: "Metni PascalCase biçimine çevir",
    en: "Convert text to PascalCase"
  },
  keywords: {
    tr: [
      "pascalcase",
      "sınıf adı",
      "pascal case"
    ],
    en: [
      "pascalcase",
      "pascal case converter",
      "class name"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Sınıf ve bileşen adları için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For class and component names. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

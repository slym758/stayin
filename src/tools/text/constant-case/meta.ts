import { defineTool } from "@/core/define";

export default defineTool({
  id: "constant-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "sabit-case-cevir",
    en: "constant-case"
  },
  name: {
    tr: "CONSTANT_CASE'e çevir",
    en: "CONSTANT_CASE converter"
  },
  summary: {
    tr: "Metni CONSTANT_CASE biçimine çevir",
    en: "Convert text to CONSTANT_CASE"
  },
  keywords: {
    tr: [
      "sabit adı",
      "büyük harf alt çizgi",
      "env değişkeni"
    ],
    en: [
      "constant case",
      "screaming snake case",
      "env variable names"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Sabitler ve ortam değişkenleri için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For constants and environment variables. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

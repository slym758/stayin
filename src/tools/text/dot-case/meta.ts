import { defineTool } from "@/core/define";

export default defineTool({
  id: "dot-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "dot-case-cevir",
    en: "dot-case"
  },
  name: {
    tr: "dot.case'e çevir",
    en: "dot.case converter"
  },
  summary: {
    tr: "Metni dot.case biçimine çevir",
    en: "Convert text to dot.case"
  },
  keywords: {
    tr: [
      "noktalı yazım",
      "dot case",
      "ayar anahtarı"
    ],
    en: [
      "dot case",
      "dot notation",
      "config keys"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Ayar anahtarları ve çeviri anahtarları için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For config and translation keys. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

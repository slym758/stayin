import { defineTool } from "@/core/define";

export default defineTool({
  id: "uppercase",
  category: "text",
  icon: "case",
  slug: {
    tr: "buyuk-harfe-cevir",
    en: "uppercase"
  },
  name: {
    tr: "Büyük harfe çevir",
    en: "Uppercase converter"
  },
  summary: {
    tr: "Metni BÜYÜK HARF / UPPERCASE biçimine çevir",
    en: "Convert text to BÜYÜK HARF / UPPERCASE"
  },
  keywords: {
    tr: [
      "büyük harf",
      "harfleri büyüt",
      "caps"
    ],
    en: [
      "uppercase",
      "convert to uppercase",
      "capital letters",
      "all caps"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Başlıklar ve vurgu için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For headings and emphasis. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

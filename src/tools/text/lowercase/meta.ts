import { defineTool } from "@/core/define";

export default defineTool({
  id: "lowercase",
  category: "text",
  icon: "case",
  slug: {
    tr: "kucuk-harfe-cevir",
    en: "lowercase"
  },
  name: {
    tr: "Küçük harfe çevir",
    en: "Lowercase converter"
  },
  summary: {
    tr: "Metni küçük harf / lowercase biçimine çevir",
    en: "Convert text to küçük harf / lowercase"
  },
  keywords: {
    tr: [
      "küçük harf",
      "harfleri küçült",
      "büyük harfi küçük yap"
    ],
    en: [
      "lowercase",
      "convert to lowercase",
      "small letters"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Yanlışlıkla Caps Lock açık yazılmış metinler için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For text typed with Caps Lock on by mistake. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

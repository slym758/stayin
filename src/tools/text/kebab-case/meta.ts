import { defineTool } from "@/core/define";

export default defineTool({
  id: "kebab-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "kebab-case-cevir",
    en: "kebab-case"
  },
  name: {
    tr: "kebab-case'e çevir",
    en: "kebab-case converter"
  },
  summary: {
    tr: "Metni kebab-case biçimine çevir",
    en: "Convert text to kebab-case"
  },
  keywords: {
    tr: [
      "kebab case",
      "tireli yazım",
      "css sınıf adı"
    ],
    en: [
      "kebab case",
      "dash case",
      "css class names"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. CSS sınıfları, dosya adları ve adresler için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). For CSS classes, file names and URLs. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

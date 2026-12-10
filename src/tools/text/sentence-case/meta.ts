import { defineTool } from "@/core/define";

export default defineTool({
  id: "sentence-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "cumle-duzeni",
    en: "sentence-case"
  },
  name: {
    tr: "Cümle düzenine çevir",
    en: "Sentence case converter"
  },
  summary: {
    tr: "Metni Cümle düzeni / Sentence case biçimine çevir",
    en: "Convert text to Cümle düzeni / Sentence case"
  },
  keywords: {
    tr: [
      "cümle düzeni",
      "ilk harf büyük",
      "cümle başı büyük harf"
    ],
    en: [
      "sentence case",
      "capitalize sentences",
      "first letter capital"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Her cümlenin yalnızca ilk harfi büyük kalır; büyük harfle yazılmış metni düzeltmek için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). Only each sentence's first letter stays capital; for fixing text written in capitals. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

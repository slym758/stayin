import { defineTool } from "@/core/define";

export default defineTool({
  id: "title-case",
  category: "text",
  icon: "case",
  slug: {
    tr: "baslik-duzeni",
    en: "title-case"
  },
  name: {
    tr: "Başlık Düzenine çevir",
    en: "Title Case converter"
  },
  summary: {
    tr: "Metni Başlık Düzeni / Title Case biçimine çevir",
    en: "Convert text to Başlık Düzeni / Title Case"
  },
  keywords: {
    tr: [
      "her kelimenin baş harfi büyük",
      "başlık düzeni",
      "title case"
    ],
    en: [
      "title case",
      "capitalize each word",
      "headline case"
    ]
  },
  howItWorks: {
    tr: "Her satır ayrı işlenir; kelimeler boşluk, tire, alt çizgi ve büyük harf geçişlerinden (sonSiparisTarihi gibi) ayrılır. Her kelimenin ilk harfi büyük yapılır; başlıklar ve isim listeleri için. Türkçe harfler (İ, ı, ş, ğ) doğru dönüştürülür.",
    en: "Each line is converted on its own; words are split at spaces, dashes, underscores and case changes (as in lastOrderDate). Every word gets a capital first letter; for headings and name lists. Turkish letters (İ, ı, ş, ğ) convert correctly."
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

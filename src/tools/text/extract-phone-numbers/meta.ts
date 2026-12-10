import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-phone-numbers",
  category: "text",
  icon: "phone",
  slug: {
    tr: "telefon-numarasi-cikar",
    en: "extract-phone-numbers"
  },
  name: {
    tr: "Telefon numaralarını çıkar",
    en: "Extract phone numbers"
  },
  summary: {
    tr: "Metindeki telefon numaralarını bul",
    en: "Find phone numbers in text"
  },
  keywords: {
    tr: [
      "telefon çıkar",
      "numara bul",
      "telefon listesi"
    ],
    en: [
      "extract phone numbers",
      "phone number extractor",
      "find phone numbers"
    ]
  },
  howItWorks: {
    tr: "Alan kodu, ülke kodu (+90), parantez ve boşluk/tire/nokta ayırıcıları olan numaralar bulunur; 12 gibi kısa sayılar atlanır. Biçimler ülkeden ülkeye çok değiştiği için sonucu gözden geçirmeni öneririz.",
    en: "Finds numbers with area or country codes (+44), brackets and space/dash/dot separators; short numbers like 12 are skipped. Formats vary a lot by country, so give the result a quick check."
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

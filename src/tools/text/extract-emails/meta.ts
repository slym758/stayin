import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-emails",
  category: "text",
  icon: "mail",
  slug: {
    tr: "metinden-e-posta-cikar",
    en: "extract-emails"
  },
  name: {
    tr: "Metinden e-posta adreslerini çıkar",
    en: "Extract emails"
  },
  summary: {
    tr: "Metindeki bütün e-posta adreslerini bul",
    en: "Find every email address in text"
  },
  keywords: {
    tr: [
      "e-posta çıkar",
      "mail adresi bul",
      "email listesi"
    ],
    en: [
      "extract emails",
      "email extractor",
      "find email addresses"
    ]
  },
  howItWorks: {
    tr: "ad@alanadi.uzanti biçimindeki adresler bulunur; Türkçe karakterli adresler de tanınır. Tekrarlar çıkarılıp liste alfabetik sıralanabilir. Metin cihazından çıkmadığı için müşteri ya da katılımcı listeleri gibi kişisel verilerde güvenle kullanılabilir.",
    en: "Addresses in name@domain.tld form are found, including ones with non-English letters. Duplicates can be removed and the list sorted. The text never leaves your device, so it is safe for customer or attendee lists."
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

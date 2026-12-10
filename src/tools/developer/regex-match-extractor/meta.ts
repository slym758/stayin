import { defineTool } from "@/core/define";

export default defineTool({
  id: "regex-match-extractor",
  category: "developer",
  icon: "regex",
  slug: {
    tr: "regex-eslesme-cikar",
    en: "regex-match-extractor"
  },
  name: {
    tr: "Regex eşleşmelerini çıkar",
    en: "Regex match extractor"
  },
  summary: {
    tr: "Bütün eşleşmeleri ya da yakalama gruplarını liste halinde al",
    en: "Pull every match or capture group into a list"
  },
  keywords: {
    tr: [
      "regex eşleşme",
      "regex çıkar",
      "metinden desen çıkar"
    ],
    en: [
      "regex extract",
      "regex matches",
      "capture group extractor"
    ]
  },
  howItWorks: {
    tr: "Düzenli ifadenin bütün eşleşmeleri bulunur; grup numarası seçersen yalnızca o yakalama grubu (örneğin tarihten yalnızca yıl) alınır. Tekrarları çıkarabilirsin. Kayıt dosyalarından ID, tarih ya da kod toplamak için.",
    en: "Every match of your pattern is found; choose a group number to take only that capture group (say, just the year of a date). Remove duplicates if you like. For collecting IDs, dates or codes from logs."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

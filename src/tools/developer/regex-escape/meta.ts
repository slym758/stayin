import { defineTool } from "@/core/define";

export default defineTool({
  id: "regex-escape",
  category: "developer",
  icon: "regex",
  slug: {
    tr: "regex-kacis",
    en: "regex-escape"
  },
  name: {
    tr: "Regex kaçışla",
    en: "Regex escape"
  },
  summary: {
    tr: "Metni düzenli ifadede birebir eşleşecek şekilde kaçışla",
    en: "Escape text so it matches literally in a regex"
  },
  keywords: {
    tr: [
      "regex kaçış",
      "düzenli ifade özel karakter",
      "regex escape"
    ],
    en: [
      "regex escape",
      "escape special characters",
      "literal regex"
    ]
  },
  howItWorks: {
    tr: ". * + ? ^ $ { } ( ) | [ ] \\ / - karakterlerinin önüne \\ eklenir; sonuç bir düzenli ifadenin içinde olduğu gibi eşleşir. Kullanıcıdan gelen bir arama metnini regex'e koymadan önce mutlaka yapılması gereken adımdır.",
    en: "A \\ is put before . * + ? ^ $ { } ( ) | [ ] \\ / -, so the result matches literally inside a regular expression. A must before putting user search text into a regex."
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

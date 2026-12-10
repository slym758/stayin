import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-validator",
  category: "data",
  icon: "check",
  slug: {
    tr: "json-dogrula",
    en: "json-validator"
  },
  name: {
    tr: "JSON doğrulayıcı",
    en: "JSON validator"
  },
  summary: {
    tr: "Söz dizimi hatalarını tam satır ve sütunla bul",
    en: "Find syntax errors with exact line and column"
  },
  keywords: {
    tr: [
      "json doğrula",
      "json hata",
      "json kontrol"
    ],
    en: [
      "json validator",
      "validate json",
      "json lint"
    ]
  },
  howItWorks: {
    tr: "JSON katı kurallara göre denetlenir; sondaki virgül, tek tırnak, eksik tırnak ya da kapanmamış parantez gibi hatalarda sorunun satır ve sütunu gösterilir. Geçerliyse veri türü, öğe/anahtar sayısı ve iç içe derinlik bildirilir.",
    en: "JSON is checked against the strict rules; errors such as trailing commas, single quotes, missing quotes or unclosed brackets show their line and column. Valid input reports its type, item/key count and nesting depth."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

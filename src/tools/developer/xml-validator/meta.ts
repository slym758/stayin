import { defineTool } from "@/core/define";

export default defineTool({
  id: "xml-validator",
  category: "developer",
  icon: "check",
  slug: {
    tr: "xml-dogrula",
    en: "xml-validator"
  },
  name: {
    tr: "XML doğrulayıcı",
    en: "XML validator"
  },
  summary: {
    tr: "XML'in iyi biçimlendirilmiş olup olmadığını satır numarasıyla kontrol et",
    en: "Check XML is well-formed, with line numbers"
  },
  keywords: {
    tr: [
      "xml doğrula",
      "xml hata bul",
      "xml kontrol"
    ],
    en: [
      "xml validator",
      "check xml",
      "xml well-formed"
    ]
  },
  howItWorks: {
    tr: "Kapanmamış ya da yanlış kapatılmış etiketler, tırnaksız ve tekrarlanan öznitelikler, birden fazla kök öğe ve kaçışsız & karakterleri aranır; ilk hata satır numarasıyla bildirilir. Şema (XSD) doğrulaması yapılmaz, yalnızca söz dizimi denetlenir.",
    en: "Looks for unclosed or mismatched tags, unquoted and duplicate attributes, more than one root and unescaped & characters; the first problem is reported with its line number. Schema (XSD) validation isn't done, only syntax."
  },
  io: {
    accepts: [
      "application/xml",
      "text/xml",
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

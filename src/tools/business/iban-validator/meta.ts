import { defineTool } from "@/core/define";

export default defineTool({
  id: "iban-validator",
  category: "business",
  icon: "vIban",
  slug: {
    tr: "iban-dogrula",
    en: "iban-validator"
  },
  name: {
    tr: "IBAN doğrulama",
    en: "IBAN validator"
  },
  summary: {
    tr: "IBAN'ın uzunluğunu ve kontrol basamaklarını denetle",
    en: "Check an IBAN's length and check digits"
  },
  keywords: {
    tr: [
      "iban kontrol",
      "iban doğru mu",
      "iban sorgulama"
    ],
    en: [
      "iban validator",
      "check iban",
      "iban checker"
    ]
  },
  howItWorks: {
    tr: "Bir ya da alt alta birçok IBAN yapıştır; her biri ülkesine göre uzunluk ve ISO 13616 mod-97 kontrol basamaklarıyla denetlenir. Geçerli olanlar 4'lü gruplar hâlinde yazılır, Türk IBAN'larında banka kodu gösterilir. Hesabın var olup olmadığı sorgulanmaz; hiçbir şey gönderilmez.",
    en: "Paste one or many IBANs, one per line; each is checked for its country's length and the ISO 13616 mod-97 check digits. Valid ones are printed in groups of four. It cannot tell whether the account exists, and nothing is sent anywhere."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "tc-kimlik-validator",
  category: "utilities",
  icon: "vTc",
  slug: {
    tr: "tc-kimlik-no-dogrula",
    en: "turkish-id-number-validator"
  },
  name: {
    tr: "T.C. kimlik no doğrulama",
    en: "Turkish ID number validator"
  },
  summary: {
    tr: "11 haneli kimlik numarasının algoritmaya uyup uymadığı",
    en: "Does an 11-digit Turkish ID pass the checksum?"
  },
  keywords: {
    tr: [
      "tc kimlik kontrol",
      "kimlik numarası doğrulama",
      "tc no algoritması"
    ],
    en: [
      "turkish id validator",
      "tc kimlik checksum",
      "turkish national id"
    ]
  },
  howItWorks: {
    tr: "Bir ya da alt alta birçok numara yapıştır; 11 hane, sıfırla başlamama ve 10. ile 11. hanenin kontrol formülleri denetlenir. Yalnızca biçim doğrulaması yapılır: numaranın gerçek bir kişiye ait olup olmadığı sorgulanmaz ve veri cihazından çıkmaz. Form ve veri temizliği testleri için.",
    en: "Paste one or many numbers, one per line; it checks 11 digits, no leading zero and the formulas for the 10th and 11th digits. This is format validation only: it does not look anyone up, and nothing leaves your device. For form and data-cleaning tests."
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

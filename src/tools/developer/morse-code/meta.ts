import { defineTool } from "@/core/define";

export default defineTool({
  id: "morse-code",
  category: "developer",
  icon: "radio",
  slug: {
    tr: "mors-alfabesi-cevirici",
    en: "morse-code-translator"
  },
  name: {
    tr: "Mors alfabesi çevirici",
    en: "Morse code translator"
  },
  summary: {
    tr: "Metni Mors koduna, Mors kodunu metne çevir",
    en: "Translate text to Morse code and back"
  },
  keywords: {
    tr: [
      "mors alfabesi",
      "mors kodu",
      "mors çevirici"
    ],
    en: [
      "morse code",
      "morse translator",
      "text to morse"
    ]
  },
  howItWorks: {
    tr: "Harfler nokta ve çizgiye, kelimeler / ile ayrılarak çevrilir; Türkçe Ç, Ğ, Ö, Ş, Ü harflerinin Mors karşılıkları da desteklenir. Çözerken · • ve — gibi benzer işaretler de tanınır, bilinmeyen kodlar � olarak gösterilir.",
    en: "Letters become dots and dashes, with words separated by /; Turkish Ç, Ğ, Ö, Ş, Ü have their Morse codes too. Decoding also accepts look-alikes such as · • and —, and unknown codes show as �."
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

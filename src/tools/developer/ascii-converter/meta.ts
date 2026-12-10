import { defineTool } from "@/core/define";

export default defineTool({
  id: "ascii-converter",
  category: "developer",
  icon: "hash",
  slug: {
    tr: "metin-ascii-kod-cevirici",
    en: "text-to-ascii-codes"
  },
  name: {
    tr: "Metin ⇄ ASCII kodları",
    en: "Text ⇄ ASCII codes"
  },
  summary: {
    tr: "Her karakterin ondalık kodunu al ya da kodlardan metin yap",
    en: "Get each character's decimal code, or rebuild text from codes"
  },
  keywords: {
    tr: [
      "ascii kod",
      "karakter kodu",
      "ascii çevir"
    ],
    en: [
      "ascii codes",
      "text to ascii",
      "character codes"
    ]
  },
  howItWorks: {
    tr: "Her karakter ondalık kod noktasına çevrilir (A = 65, ç = 231, 🙂 = 128578); ASCII aralığında (0–127) bunlar klasik ASCII kodlarıdır. Ters yönde metindeki bütün sayılar karakterlere dönüştürülür.",
    en: "Each character becomes its decimal code point (A = 65, é = 233, 🙂 = 128578); within 0–127 these are the classic ASCII codes. In reverse, every number in the text is turned into a character."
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

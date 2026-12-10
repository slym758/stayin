import { defineTool } from "@/core/define";

export default defineTool({
  id: "code-point-converter",
  category: "developer",
  icon: "hash",
  slug: {
    tr: "unicode-kod-noktasi",
    en: "unicode-code-points"
  },
  name: {
    tr: "Metin ⇄ Unicode kod noktaları",
    en: "Text ⇄ Unicode code points"
  },
  summary: {
    tr: "Her karakteri U+0041 biçiminde göster",
    en: "Show each character as U+0041"
  },
  keywords: {
    tr: [
      "kod noktası",
      "unicode numara",
      "U+ çevir"
    ],
    en: [
      "code points",
      "unicode code point",
      "U+ notation"
    ]
  },
  howItWorks: {
    tr: "Her karakter (emoji tek karakter sayılarak) U+ ile başlayan onaltılık kod noktasına çevrilir; ters yönde U+ listesi metne döner. Bir karakteri belgelerde ya da hata kayıtlarında kesin olarak belirtmek için.",
    en: "Each character (emoji counted as one) becomes its hex code point starting with U+; in reverse a U+ list becomes text. For naming a character exactly in docs or bug reports."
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

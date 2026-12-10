import { defineTool } from "@/core/define";

export default defineTool({
  id: "hex-decoder",
  category: "developer",
  icon: "binary",
  slug: {
    tr: "hexi-metne-cevir",
    en: "hex-to-text"
  },
  name: {
    tr: "Onaltılığı (hex) metne çevir",
    en: "Hex to text"
  },
  summary: {
    tr: "Onaltılık baytları okunabilir metne dönüştür",
    en: "Turn hexadecimal bytes back into text"
  },
  keywords: {
    tr: [
      "hex çöz",
      "hex metin",
      "hex to text"
    ],
    en: [
      "hex to text",
      "hex decoder",
      "hex to string"
    ]
  },
  howItWorks: {
    tr: "Boşluklu ya da bitişik yazılmış onaltılık baytlar (0x ve \\x ön ekleri dahil) okunur ve UTF-8 metin olarak çözülür. Geçersiz bir hane ya da UTF-8 olmayan bir bayt dizisi varsa uyarı verilir.",
    en: "Hex bytes, spaced or run together (0x and \\x prefixes allowed), are read and decoded as UTF-8 text. An invalid digit or a byte sequence that isn't UTF-8 is reported."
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

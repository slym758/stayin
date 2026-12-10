import { defineTool } from "@/core/define";

export default defineTool({
  id: "hex-encoder",
  category: "developer",
  icon: "binary",
  slug: {
    tr: "metni-hexe-cevir",
    en: "text-to-hex"
  },
  name: {
    tr: "Metni onaltılığa (hex) çevir",
    en: "Text to hex"
  },
  summary: {
    tr: "Metnin UTF-8 baytlarını onaltılık sayılarla göster",
    en: "Show text's UTF-8 bytes in hexadecimal"
  },
  keywords: {
    tr: [
      "hex çevir",
      "metin hex",
      "onaltılık"
    ],
    en: [
      "text to hex",
      "hex encoder",
      "string to hex"
    ]
  },
  howItWorks: {
    tr: "Metin UTF-8 baytlarına çevrilir ve her bayt iki haneli onaltılık sayı olur: 'ç' iki bayttır (c3 a7). Ayırıcıyı (boşluk, yok, virgül, satır) ve büyük harfi seçebilirsin. Kodlama sorunlarını ayıklamak ve protokol verisi hazırlamak için.",
    en: "Text is turned into UTF-8 bytes and each byte becomes a two-digit hex number: 'é' is two bytes (c3 a9). Choose the separator (space, none, comma, line) and uppercase. For debugging encoding problems and preparing protocol data."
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

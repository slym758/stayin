import { defineTool } from "@/core/define";

export default defineTool({
  id: "random-string",
  category: "security",
  icon: "textCursor",
  slug: {
    tr: "rastgele-metin-uret",
    en: "random-string-generator"
  },
  name: {
    tr: "Rastgele dize ve anahtar üretici",
    en: "Random string & key generator"
  },
  summary: {
    tr: "Harf-rakam, hex, Base64 ya da özel karakterlerle rastgele dize",
    en: "Random strings in alphanumeric, hex, Base64 or a custom set"
  },
  keywords: {
    tr: [
      "rastgele dize",
      "api anahtarı üret",
      "rastgele hex"
    ],
    en: [
      "random string generator",
      "random hex",
      "api key generator"
    ]
  },
  howItWorks: {
    tr: "Biçimi, uzunluğu ve adedi seç; entropi bit cinsinden gösterilir. Hex ve Base64 modları rastgele baytlardan üretir; API anahtarı, oturum sırrı, kupon kodu ya da test kimliği için idealdir. Özel modda yalnızca kendi seçtiğin karakterler kullanılır.",
    en: "Choose a format, length and count; entropy is shown in bits. Hex and Base64 modes are built from random bytes, ideal for API keys, session secrets, coupon codes or test IDs. Custom mode uses only the characters you pick."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "pin-generator",
  category: "security",
  icon: "grid3x3",
  slug: {
    tr: "pin-kodu-uret",
    en: "pin-generator"
  },
  name: {
    tr: "PIN kodu üretici",
    en: "PIN generator"
  },
  summary: {
    tr: "Tahmin edilmesi zor 4–12 haneli PIN kodları",
    en: "Hard-to-guess PIN codes, 4 to 12 digits"
  },
  keywords: {
    tr: [
      "pin kodu",
      "rastgele pin",
      "şifre rakam"
    ],
    en: [
      "pin generator",
      "random pin",
      "secure pin"
    ]
  },
  howItWorks: {
    tr: "Hane sayısını seç; PIN'ler kriptografik rastgelelikle üretilir. Eleme açıkken 1111, 1234, doğum yılı gibi 19xx/20xx, 1212 ve 1221 gibi ilk denenen kalıplar atlanır.",
    en: "Pick the number of digits; PINs are generated with cryptographic randomness. With skipping on, the patterns tried first (1111, 1234, years like 19xx/20xx, 1212, 1221) are left out."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

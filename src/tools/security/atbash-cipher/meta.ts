import { defineTool } from "@/core/define";

export default defineTool({
  id: "atbash-cipher",
  category: "security",
  icon: "scAtbash",
  slug: {
    tr: "atbas-sifreleme",
    en: "atbash-cipher"
  },
  name: {
    tr: "Atbaş şifreleme",
    en: "Atbash cipher"
  },
  summary: {
    tr: "Alfabeyi tersine çevirerek şifrele (A↔Z)",
    en: "Mirror the alphabet to encipher (A↔Z)"
  },
  keywords: {
    tr: [
      "atbash",
      "ters alfabe şifresi",
      "ayna şifre"
    ],
    en: [
      "atbash cipher",
      "reverse alphabet cipher",
      "atbash decoder"
    ]
  },
  howItWorks: {
    tr: "Her harf alfabenin karşı ucundaki harfle değiştirilir (A↔Z, B↔Y). Aynı işlem hem şifreler hem çözer. İngilizce ya da Türkçe alfabe kullanılabilir; bulmaca ve eğitim içindir.",
    en: "Each letter is swapped with its mirror at the other end of the alphabet (A↔Z, B↔Y). The same step both encrypts and decrypts. English or Turkish alphabet; for puzzles and learning."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "vigenere-cipher",
  category: "security",
  icon: "scVigenere",
  slug: {
    tr: "vigenere-sifreleme",
    en: "vigenere-cipher"
  },
  name: {
    tr: "Vigenère şifreleme",
    en: "Vigenère cipher"
  },
  summary: {
    tr: "Anahtar kelimeyle çok alfabeli şifreleme",
    en: "Polyalphabetic encryption with a keyword"
  },
  keywords: {
    tr: [
      "vigenere şifresi",
      "anahtarlı şifreleme",
      "klasik şifre"
    ],
    en: [
      "vigenere cipher",
      "vigenere decoder",
      "keyword cipher"
    ]
  },
  howItWorks: {
    tr: "Anahtar kelimenin her harfi sıradaki harfi farklı miktarda kaydırır; yalnızca harfler şifrelenir, boşluk ve noktalama anahtarı ilerletmez. Aynı anahtarla çöz modunda metin geri gelir. İngilizce ya da Türkçe alfabe seçilebilir; eğitim amaçlıdır.",
    en: "Each letter of the keyword shifts the next letter by a different amount; only letters are enciphered and spaces or punctuation don't advance the key. Decrypt with the same key to get the text back. English or Turkish alphabet; for learning."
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

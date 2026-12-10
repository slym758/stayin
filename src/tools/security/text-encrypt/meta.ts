import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-encrypt",
  category: "security",
  icon: "lock",
  slug: {
    tr: "metin-sifrele",
    en: "encrypt-text"
  },
  name: {
    tr: "Metni parolayla şifrele",
    en: "Encrypt text with a password"
  },
  summary: {
    tr: "Notları AES-256 ile şifrele, aynı parolayla geri çöz",
    en: "Encrypt notes with AES-256 and decrypt them with the same password"
  },
  keywords: {
    tr: [
      "metin şifreleme",
      "şifreli not",
      "aes şifreleme"
    ],
    en: [
      "encrypt text",
      "password protect text",
      "aes encryption online"
    ]
  },
  howItWorks: {
    tr: "Metni yaz ve parola belirle; AES-256-GCM ile şifrelenmiş, paylaşılabilir bir metin çıkar. Karşı taraf bu sayfada aynı parolayla çözer. Anahtar parolandan PBKDF2 ile 600.000 turda türetilir; GCM sayesinde yanlış parola ya da metindeki en küçük değişiklik fark edilir. Hiçbir şey sunucuya gitmez.",
    en: "Write your text and set a password to get shareable AES-256-GCM ciphertext; the recipient decrypts it here with the same password. The key is derived with 600,000 rounds of PBKDF2, and GCM detects a wrong password or any change to the text. Nothing reaches a server."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

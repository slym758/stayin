import { defineTool } from "@/core/define";

export default defineTool({
  id: "file-encrypt",
  category: "security",
  icon: "fileLock",
  slug: {
    tr: "dosya-sifrele",
    en: "encrypt-file"
  },
  name: {
    tr: "Dosyayı parolayla şifrele",
    en: "Encrypt a file with a password"
  },
  summary: {
    tr: "Her türlü dosyayı AES-256 ile kilitle, sonra geri aç",
    en: "Lock any file with AES-256 and unlock it later"
  },
  keywords: {
    tr: [
      "dosya şifreleme",
      "dosyaya şifre koy",
      "şifreli dosya"
    ],
    en: [
      "encrypt file",
      "password protect file",
      "file encryption online"
    ]
  },
  howItWorks: {
    tr: "Bir dosya seç ve parola belirle; dosya adıyla birlikte AES-256-GCM ile şifrelenip .stayin dosyası olarak iner. Açmak için .stayin dosyasını bu sayfaya yükleyip parolayı girersin. Bulutta ya da e-postada güvenle saklamak için; dosya cihazından hiç çıkmaz.",
    en: "Pick a file and set a password; it is encrypted with its name using AES-256-GCM and downloaded as a .stayin file. To open it, load the .stayin file here and enter the password. Good for storing files safely in the cloud or email; the file never leaves your device."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

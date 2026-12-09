import { defineTool } from "@/core/define";

export default defineTool({
  id: "password-generator",
  category: "security",
  icon: "key",
  slug: { tr: "sifre-olusturucu", en: "password-generator" },
  name: { tr: "Şifre oluşturucu", en: "Password generator" },
  summary: { tr: "Güçlü, rastgele şifreler üret ve gücünü gör", en: "Make strong random passwords and see how strong they are" },
  keywords: { tr: ["güçlü şifre", "rastgele şifre", "parola", "şifre üret"], en: ["strong password", "random password", "passphrase", "secure password"] },
  howItWorks: {
    tr: "Şifreler tarayıcının kriptografik rastgele sayı üreticisiyle, eşit olasılıkla üretilir. Hiçbir şey kaydedilmez ya da gönderilmez. Güç, olası şifre sayısına göre bit olarak gösterilir.",
    en: "Passwords come from the browser's cryptographic random generator with every character equally likely. Nothing is stored or sent. Strength is shown in bits, from how many passwords were possible.",
  },
  io: { accepts: [], produces: [] },
  chainable: false,
  featured: true,
});

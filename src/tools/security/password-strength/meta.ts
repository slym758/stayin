import { defineTool } from "@/core/define";

export default defineTool({
  id: "password-strength",
  category: "security",
  icon: "scStrength",
  slug: {
    tr: "parola-gucu-test",
    en: "password-strength-checker"
  },
  name: {
    tr: "Parola gücü denetleyici",
    en: "Password strength checker"
  },
  summary: {
    tr: "Parolan ne kadar güçlü, kaç sürede kırılır?",
    en: "How strong is your password and how long to crack?"
  },
  keywords: {
    tr: [
      "şifre güvenliği",
      "parola testi",
      "şifre ne kadar güçlü"
    ],
    en: [
      "password strength",
      "password checker",
      "how secure is my password"
    ]
  },
  howItWorks: {
    tr: "Parolayı yaz; karakter çeşitliliği ve uzunluktan entropi tahmin edilir, yaygın parolalar, klavye dizileri, tekrarlar ve yıllar için puan düşülür. Çevrimiçi ve çevrimdışı saldırıda tahmini kırılma süresi ve iyileştirme önerileri gösterilir. Parola bu sekmeden çıkmaz.",
    en: "Type a password; entropy is estimated from length and character variety, with penalties for common passwords, keyboard runs, repeats and years. You see estimated crack times for online and offline attacks and tips to improve. The password never leaves this tab."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

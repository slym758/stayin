import { defineTool } from "@/core/define";

export default defineTool({
  id: "rot13",
  category: "developer",
  icon: "lock",
  slug: {
    tr: "rot13-sifrele",
    en: "rot13"
  },
  name: {
    tr: "ROT13 / ROT47",
    en: "ROT13 / ROT47"
  },
  summary: {
    tr: "Harfleri 13 kaydıran klasik şifre; iki kez uygulayınca geri döner",
    en: "The classic letter-rotation cipher; apply twice to undo"
  },
  keywords: {
    tr: [
      "rot13",
      "rot47",
      "sezar şifresi",
      "spoiler gizle"
    ],
    en: [
      "rot13",
      "rot47",
      "caesar cipher",
      "hide spoilers"
    ]
  },
  howItWorks: {
    tr: "ROT13 her İngilizce harfi alfabede 13 harf kaydırır; aynı işlem bir kez daha uygulanınca metin geri gelir. ROT47 rakam ve sembolleri de karıştırır. Gerçek bir güvenlik sağlamaz; forumlarda spoiler ve bulmaca cevabı gizlemek için kullanılır. Türkçe harfler değişmeden kalır.",
    en: "ROT13 shifts every English letter 13 places; applying it again restores the text. ROT47 scrambles digits and symbols too. It offers no real security; it's used to hide spoilers and puzzle answers. Accented letters are left unchanged."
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

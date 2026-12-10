import { defineTool } from "@/core/define";

export default defineTool({
  id: "random-name",
  category: "utilities",
  icon: "userRound",
  slug: {
    tr: "rastgele-isim-uret",
    en: "random-name-generator"
  },
  name: {
    tr: "Rastgele isim üretici",
    en: "Random name generator"
  },
  summary: {
    tr: "Türkçe ya da İngilizce ad soyad ve kullanıcı adı üret",
    en: "Turkish or English full names and usernames"
  },
  keywords: {
    tr: [
      "rastgele isim",
      "isim üret",
      "türkçe isim"
    ],
    en: [
      "random name generator",
      "fake name",
      "username generator"
    ]
  },
  howItWorks: {
    tr: "Dil, cinsiyet ve türü seç; ad soyad, yalnız ad ya da kullanıcı adı üretilir. Test verisi, form denemesi, hikâye karakterleri ya da oyun takma adı için kullanabilirsin.",
    en: "Pick a language, gender and kind to get full names, first names or usernames. Useful for test data, form testing, story characters or gaming nicknames."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

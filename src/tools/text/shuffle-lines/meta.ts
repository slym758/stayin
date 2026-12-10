import { defineTool } from "@/core/define";

export default defineTool({
  id: "shuffle-lines",
  category: "text",
  icon: "shuffle",
  slug: {
    tr: "satirlari-karistir",
    en: "shuffle-lines"
  },
  name: {
    tr: "Satırları karıştır",
    en: "Shuffle lines"
  },
  summary: {
    tr: "Satırları rastgele, adil bir sıraya diz",
    en: "Put lines in a random, fair order"
  },
  keywords: {
    tr: [
      "satır karıştır",
      "listeyi karıştır",
      "rastgele sırala",
      "kura sırası"
    ],
    en: [
      "shuffle lines",
      "randomize list",
      "random order",
      "shuffle list"
    ]
  },
  howItWorks: {
    tr: "Fisher–Yates karıştırması ve tarayıcının kriptografik rastgele sayı üreticisi kullanılır; her sıralamanın çıkma olasılığı eşittir. Sunum sırası, takım listesi ya da soru sırası belirlemek için. Metni değiştirmeden yeniden karıştırmak için girişe bir boşluk ekleyip silmen yeter.",
    en: "Uses a Fisher–Yates shuffle with the browser's cryptographic random generator, so every order is equally likely. For presentation order, team lists or quiz questions. To reshuffle without changing the text, add and remove a space in the input."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

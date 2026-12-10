import { defineTool } from "@/core/define";

export default defineTool({
  id: "random-picker",
  category: "utilities",
  icon: "shuffle",
  slug: {
    tr: "kura-cek",
    en: "random-picker"
  },
  name: {
    tr: "Kura çek ve takımlara böl",
    en: "Random picker & team splitter"
  },
  summary: {
    tr: "Listeden kazanan seç, listeyi karıştır ya da eşit takımlar kur",
    en: "Pick winners, shuffle a list or split into even teams"
  },
  keywords: {
    tr: [
      "kura çekme",
      "çekiliş",
      "takım oluşturma"
    ],
    en: [
      "random picker",
      "random name picker",
      "team generator"
    ]
  },
  howItWorks: {
    tr: "İsimleri satır satır ya da virgülle yaz. Kazanan seç, listeyi karıştır ya da istediğin sayıda dengeli takıma böl. Seçileni listeden çıkararak art arda çekiliş yapabilirsin; tekrarlanan isimler istersen birleştirilir.",
    en: "Enter names one per line or separated by commas. Pick winners, shuffle the list or split it into balanced teams. Remove winners as you go for repeated draws; duplicates can be merged."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});

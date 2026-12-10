import { defineTool } from "@/core/define";

export default defineTool({
  id: "passphrase-generator",
  category: "security",
  icon: "keyRound",
  slug: {
    tr: "parola-cumlesi-uret",
    en: "passphrase-generator"
  },
  name: {
    tr: "Parola cümlesi üretici",
    en: "Passphrase generator"
  },
  summary: {
    tr: "Akılda kalan ama güçlü, kelimelerden oluşan parolalar",
    en: "Strong passwords made of words you can remember"
  },
  keywords: {
    tr: [
      "parola cümlesi",
      "hatırlanabilir şifre",
      "diceware"
    ],
    en: [
      "passphrase generator",
      "memorable password",
      "diceware"
    ]
  },
  howItWorks: {
    tr: "Türkçe ya da İngilizce kelime listesinden rastgele kelimeler seçilip birleştirilir (Diceware yöntemi). Kelime sayısı arttıkça güç katlanarak artar; 6 kelime, rastgele 10 karakterlik bir şifreden daha güçlüdür ama çok daha kolay hatırlanır.",
    en: "Random words from a Turkish or English list are joined together (the Diceware method). Strength grows exponentially with each word; six words beat a random 10-character password and are far easier to remember."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

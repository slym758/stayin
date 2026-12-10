import { defineTool } from "@/core/define";

export default defineTool({
  id: "dice-roller",
  category: "utilities",
  icon: "dices",
  slug: {
    tr: "zar-at",
    en: "dice-roller"
  },
  name: {
    tr: "Zar at ve yazı tura",
    en: "Dice roller & coin flip"
  },
  summary: {
    tr: "2d6+3 gibi ifadelerle zar at, yazı tura at",
    en: "Roll dice with notation like 2d6+3, or flip a coin"
  },
  keywords: {
    tr: [
      "zar at",
      "online zar",
      "yazı tura"
    ],
    en: [
      "dice roller",
      "roll dice online",
      "coin flip"
    ]
  },
  howItWorks: {
    tr: "Masa oyunlarındaki zar ifadesini yaz: 2d6 iki altı yüzlü zar, 1d20+5 yirmi yüzlü zar artı 5 demektir. Hazır düğmeler ve atış geçmişi var; altı yüzlü zarlar gerçek zar görünümünde çizilir. Yazı tura da aynı adil rastgelelikle atılır.",
    en: "Type tabletop dice notation: 2d6 is two six-sided dice, 1d20+5 a twenty-sided die plus 5. Presets and a roll history are included, and six-sided dice are drawn as real dice. The coin flip uses the same fair randomness."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "nato-alphabet",
  category: "text",
  icon: "txNato",
  slug: {
    tr: "nato-kodlama-alfabesi",
    en: "nato-phonetic-alphabet"
  },
  name: {
    tr: "Kodlama alfabesi (NATO / Türkçe)",
    en: "NATO phonetic alphabet"
  },
  summary: {
    tr: "Harfleri Alfa-Bravo ya da Adana-Bolu diye kodla",
    en: "Spell letters as Alfa-Bravo or Turkish city names"
  },
  keywords: {
    tr: [
      "nato alfabesi",
      "kodlama alfabesi",
      "adana bolu ceyhan"
    ],
    en: [
      "nato alphabet",
      "phonetic alphabet",
      "spelling alphabet"
    ]
  },
  howItWorks: {
    tr: "Metni yaz; her harf NATO kodlama alfabesindeki karşılığına (Alfa, Bravo, Charlie) ya da Türkçe il adlarıyla kodlamaya (Adana, Bolu, Ceyhan) çevrilir. Rakamlar da okunur, boşluklar / ile ayrılır. Telefonda kod, plaka ya da e-posta harflemek için.",
    en: "Type text and each letter becomes its NATO code word (Alfa, Bravo, Charlie) or the Turkish city spelling (Adana, Bolu, Ceyhan). Digits are spelled and spaces shown as /. For reading codes, plates or emails over the phone."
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

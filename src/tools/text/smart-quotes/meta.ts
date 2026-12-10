import { defineTool } from "@/core/define";

export default defineTool({
  id: "smart-quotes",
  category: "text",
  icon: "quote",
  slug: {
    tr: "kivrik-tirnaklari-duzelt",
    en: "smart-quotes-to-straight"
  },
  name: {
    tr: "Kıvrık tırnakları düzelt",
    en: "Smart quotes to straight"
  },
  summary: {
    tr: "“Akıllı” tırnak ve kesme işaretlerini düz olanlarla değiştir",
    en: "Replace curly quotes and apostrophes with straight ones"
  },
  keywords: {
    tr: [
      "kıvrık tırnak",
      "akıllı tırnak düzelt",
      "tırnak işareti değiştir"
    ],
    en: [
      "smart quotes",
      "curly quotes to straight",
      "fix quotes",
      "straight apostrophe"
    ]
  },
  howItWorks: {
    tr: "Word ve telefon klavyelerinin otomatik çevirdiği “ ” ‘ ’ « » ve benzerleri düz \" ve ' işaretlerine dönüştürülür. Kod, JSON, CSV ya da komut satırına yapıştırırken bozulan tırnaklar yüzünden çıkan hataları önler.",
    en: "The “ ” ‘ ’ « » and similar marks that Word and phone keyboards insert are turned into plain \" and '. Prevents errors from broken quotes when pasting into code, JSON, CSV or a terminal."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "css-formatter",
  category: "developer",
  icon: "alignJ",
  slug: {
    tr: "css-duzenle",
    en: "css-formatter"
  },
  name: {
    tr: "CSS biçimlendirici",
    en: "CSS formatter"
  },
  summary: {
    tr: "Sıkıştırılmış CSS'i okunur girintili hale getir",
    en: "Turn minified CSS into readable, indented code"
  },
  keywords: {
    tr: [
      "css düzenle",
      "css güzelleştir",
      "css beautify"
    ],
    en: [
      "css formatter",
      "beautify css",
      "css pretty print"
    ]
  },
  howItWorks: {
    tr: "Her kural ve özellik ayrı satıra, seçiciler virgülden sonra boşlukla yazılır; @media gibi iç içe bloklar seçtiğin girintiyle hizalanır. Yorumlar ve tırnak içindeki metinler korunur.",
    en: "Each rule and declaration goes on its own line and selectors get a space after commas; nested blocks like @media are indented as you choose. Comments and strings are kept."
  },
  io: {
    accepts: [
      "text/css",
      "text/plain"
    ],
    produces: [
      "text/css"
    ]
  },
  chainable: true
});

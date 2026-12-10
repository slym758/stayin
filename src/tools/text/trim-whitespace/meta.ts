import { defineTool } from "@/core/define";

export default defineTool({
  id: "trim-whitespace",
  category: "text",
  icon: "trim",
  slug: {
    tr: "bosluklari-kirp",
    en: "trim-whitespace"
  },
  name: {
    tr: "Satır boşluklarını kırp",
    en: "Trim whitespace"
  },
  summary: {
    tr: "Her satırın başındaki ve sonundaki boşlukları sil",
    en: "Remove spaces at the start and end of every line"
  },
  keywords: {
    tr: [
      "boşluk kırp",
      "trim",
      "satır başı boşluk sil",
      "girinti sil"
    ],
    en: [
      "trim whitespace",
      "trim lines",
      "remove leading spaces",
      "remove trailing spaces"
    ]
  },
  howItWorks: {
    tr: "Boşluk ve sekmeler her satırın iki yanından, yalnızca başından (girintiyi kaldırır) ya da yalnızca sonundan (kodda sık görülen gereksiz sondaki boşluklar) silinir. Kelimelerin arasındaki boşluklara dokunulmaz.",
    en: "Spaces and tabs are removed from both ends of every line, only the start (removes indentation) or only the end (the trailing spaces common in code). Spaces between words are left alone."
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

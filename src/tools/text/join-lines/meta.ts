import { defineTool } from "@/core/define";

export default defineTool({
  id: "join-lines",
  category: "text",
  icon: "txJoin",
  slug: {
    tr: "satirlari-birlestir",
    en: "join-lines"
  },
  name: {
    tr: "Satırları tek satırda birleştir",
    en: "Join lines into one"
  },
  summary: {
    tr: "Alt alta listeyi virgülle ayrılmış satıra çevir",
    en: "Turn a vertical list into a comma-separated line"
  },
  keywords: {
    tr: [
      "satırları birleştir",
      "listeyi virgülle ayır",
      "alt alta yazıyı yan yana"
    ],
    en: [
      "join lines",
      "list to comma separated",
      "lines to csv"
    ]
  },
  howItWorks: {
    tr: "Her satır bir öge olur ve seçtiğin ayırıcıyla (virgül, noktalı virgül, \\n, \\t…) tek satırda birleştirilir. Ögeleri tırnakla sararak SQL IN listesi ya da dizi yazabilirsin; boş satırlar atlanabilir.",
    en: "Each line becomes an item joined with your separator (comma, semicolon, \\n, \\t…). Wrap items in quotes to build a SQL IN list or an array; empty lines can be skipped."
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

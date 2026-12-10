import { defineTool } from "@/core/define";

export default defineTool({
  id: "split-to-lines",
  category: "text",
  icon: "txSplit",
  slug: {
    tr: "listeyi-satirlara-bol",
    en: "split-list-to-lines"
  },
  name: {
    tr: "Listeyi satırlara böl",
    en: "Split list into lines"
  },
  summary: {
    tr: "Virgülle ayrılmış metni alt alta yaz",
    en: "Put comma-separated items on separate lines"
  },
  keywords: {
    tr: [
      "virgülle ayrılmış listeyi böl",
      "yan yana listeyi alt alta",
      "metni böl"
    ],
    en: [
      "split comma list",
      "comma separated to lines",
      "split text"
    ]
  },
  howItWorks: {
    tr: "Virgül, noktalı virgül ya da sekmeyle ayrılmış ögeler (ya da senin belirlediğin ayırıcı) her biri bir satıra gelecek şekilde bölünür. Ögelerin başındaki ve sonundaki boşluk ve tırnaklar istenirse temizlenir.",
    en: "Items separated by commas, semicolons or tabs (or your own separator) are put one per line. Leading and trailing spaces and quotes can be trimmed."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "markdown-table-to-csv",
  category: "data",
  icon: "dtMdCsv",
  slug: {
    tr: "markdown-tablo-csv",
    en: "markdown-table-to-csv"
  },
  name: {
    tr: "Markdown tablo → CSV",
    en: "Markdown table to CSV"
  },
  summary: {
    tr: "README'deki tabloyu Excel'e aktar",
    en: "Get a Markdown table into a spreadsheet"
  },
  keywords: {
    tr: [
      "markdown tablo csv",
      "markdown excel",
      "tabloyu dışa aktar"
    ],
    en: [
      "markdown table to csv",
      "markdown to excel",
      "extract markdown table"
    ]
  },
  howItWorks: {
    tr: "Markdown tablosunu yapıştır; ayırıcı satırı atlanır, hücreler temizlenir ve virgül, noktalı virgül ya da sekmeyle ayrılmış CSV üretilir. Virgül içeren hücreler doğru tırnaklanır.",
    en: "Paste a Markdown table; the divider row is skipped, cells are trimmed and CSV is produced with comma, semicolon or tab delimiters. Cells containing commas are quoted correctly."
  },
  io: {
    accepts: [
      "text/markdown",
      "text/plain"
    ],
    produces: [
      "text/csv"
    ]
  },
  chainable: true
});

import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-to-markdown",
  category: "data",
  icon: "dtCsvMd",
  slug: {
    tr: "csv-markdown-tablo",
    en: "csv-to-markdown-table"
  },
  name: {
    tr: "CSV → Markdown tablo",
    en: "CSV to Markdown table"
  },
  summary: {
    tr: "Tabloyu README ve GitHub için Markdown'a çevir",
    en: "Turn a table into Markdown for READMEs and GitHub"
  },
  keywords: {
    tr: [
      "markdown tablo oluştur",
      "csv markdown",
      "excel tablosunu markdowna"
    ],
    en: [
      "csv to markdown",
      "markdown table generator",
      "excel to markdown"
    ]
  },
  howItWorks: {
    tr: "CSV ya da Excel'den kopyalanan tabloyu yapıştır; ilk satır başlık olarak alınır ve Markdown tablosu üretilir. Sayı sütunları otomatik sağa hizalanır; | karakterleri kaçırılır, hücre içi satır sonları <br> olur.",
    en: "Paste CSV or a table copied from a spreadsheet; the first row becomes the header and a Markdown table is produced. Number columns align right automatically, pipes are escaped and line breaks become <br>."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/markdown"
    ]
  },
  chainable: true
});

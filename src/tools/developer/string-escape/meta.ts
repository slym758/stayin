import { defineTool } from "@/core/define";

export default defineTool({
  id: "string-escape",
  category: "developer",
  icon: "dvEsc",
  slug: {
    tr: "metin-kacirma",
    en: "string-escape"
  },
  name: {
    tr: "Metin kaçırma (escape)",
    en: "String escape"
  },
  summary: {
    tr: "Metni JS, Python, SQL, kabuk ya da CSV için güvenli yaz",
    en: "Make text safe for JS, Python, SQL, shell or CSV"
  },
  keywords: {
    tr: [
      "string escape",
      "tırnak kaçırma",
      "sql tırnak"
    ],
    en: [
      "escape string",
      "escape quotes",
      "shell escape"
    ]
  },
  howItWorks: {
    tr: "Metni yapıştır ve hedefi seç: JavaScript/JSON, Python, SQL, bash, CSV, HTML ya da URL. Tırnaklar, ters bölü, satır sonları ve sekmeler o dilin kurallarına göre kaçırılır; istersen her satır ayrı işlenir.",
    en: "Paste text and pick a target: JavaScript/JSON, Python, SQL, bash, CSV, HTML or URL. Quotes, backslashes, newlines and tabs are escaped by that language's rules, optionally line by line."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown",
      "text/csv",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

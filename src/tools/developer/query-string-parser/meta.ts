import { defineTool } from "@/core/define";

export default defineTool({
  id: "query-string-parser",
  category: "developer",
  icon: "search",
  slug: {
    tr: "sorgu-parametrelerini-coz",
    en: "query-string-parser"
  },
  name: {
    tr: "Sorgu parametrelerini çöz",
    en: "Query string parser"
  },
  summary: {
    tr: "URL'deki her parametreyi çözülmüş olarak gör",
    en: "See every parameter in a URL, decoded"
  },
  keywords: {
    tr: [
      "sorgu parametresi",
      "query string",
      "url parametre çöz"
    ],
    en: [
      "query string parser",
      "url parameters",
      "parse query string"
    ]
  },
  howItWorks: {
    tr: "Tam bir adres ya da yalnızca ?a=1&b=2 kısmı yapıştırılabilir; parametreler çözülüp 'anahtar = değer' satırları ya da JSON olarak verilir. Aynı anahtar birden çok kez geçiyorsa JSON'da dizi olur.",
    en: "Paste a full URL or just the ?a=1&b=2 part; parameters are decoded and listed as 'key = value' lines or as JSON. A key that appears several times becomes an array in JSON."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

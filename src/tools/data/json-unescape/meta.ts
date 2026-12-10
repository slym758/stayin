import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-unescape",
  category: "data",
  icon: "braces",
  slug: {
    tr: "json-kacis-coz",
    en: "json-unescape"
  },
  name: {
    tr: "JSON kaçışını çöz",
    en: "JSON unescape"
  },
  summary: {
    tr: "\\n, \\\" ve \\u00e7 kaçışlarını gerçek karakterlere çevir",
    en: "Turn \\n, \\\" and \\u00e9 escapes back into text"
  },
  keywords: {
    tr: [
      "json kaçış çöz",
      "json unescape",
      "\\n düzelt"
    ],
    en: [
      "json unescape",
      "unescape string",
      "json string to text"
    ]
  },
  howItWorks: {
    tr: "Bir JSON dizesi (tırnaklı ya da tırnaksız) çözülür: \\n satır sonu, \\t sekme, \\\" tırnak ve \\u kodları karakter olur. Kayıt dosyalarında ve API yanıtlarında tek satıra sıkışmış metinleri okumak için.",
    en: "A JSON string (with or without quotes) is decoded: \\n becomes a line break, \\t a tab, \\\" a quote and \\u codes characters. For reading text squeezed onto one line in logs and API responses."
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

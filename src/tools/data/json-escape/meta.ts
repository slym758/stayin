import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-escape",
  category: "data",
  icon: "braces",
  slug: {
    tr: "json-kacis",
    en: "json-escape"
  },
  name: {
    tr: "JSON kaçışla (string)",
    en: "JSON escape"
  },
  summary: {
    tr: "Metni JSON içinde kullanılabilecek bir dizeye çevir",
    en: "Turn text into a JSON string literal"
  },
  keywords: {
    tr: [
      "json kaçış",
      "json string",
      "tırnak kaçış"
    ],
    en: [
      "json escape",
      "json string",
      "escape quotes"
    ]
  },
  howItWorks: {
    tr: "Tırnaklar, ters bölü, satır sonu ve sekme gibi karakterler \\\" \\\\ \\n \\t kaçışlarına çevrilir; sonuç bir JSON dosyasına ya da koda doğrudan yapıştırılabilir. Dış tırnakları eklemek isteğe bağlıdır.",
    en: "Quotes, backslashes, line breaks and tabs become \\\" \\\\ \\n \\t escapes, ready to paste into a JSON file or code. Adding the outer quotes is optional."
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

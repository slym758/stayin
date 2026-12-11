import { defineTool } from "@/core/define";

export default defineTool({
  id: "lines-to-array",
  category: "text",
  icon: "txArray",
  slug: {
    tr: "satirlari-diziye-cevir",
    en: "lines-to-array"
  },
  name: {
    tr: "Satırları diziye çevir",
    en: "Lines to array"
  },
  summary: {
    tr: "Listeyi JSON, JS, Python, PHP dizisine ya da SQL IN'e çevir",
    en: "Turn a list into a JSON, JS, Python or PHP array or SQL IN"
  },
  keywords: {
    tr: [
      "liste diziye",
      "satırları json dizisi",
      "sql in listesi"
    ],
    en: [
      "lines to array",
      "list to json array",
      "text to array"
    ]
  },
  howItWorks: {
    tr: "Alt alta yazılmış listeyi yapıştır; her satır bir öge olur ve seçtiğin dilde doğru tırnaklanmış bir diziye dönüşür. Sayılar tırnaksız bırakılabilir, ögeler tek satırda ya da alt alta yazılabilir.",
    en: "Paste a list, one item per line; each line becomes an item in a correctly quoted array for the language you pick. Numbers can stay unquoted and items can go on one line or one per line."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

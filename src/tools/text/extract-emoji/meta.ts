import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-emoji",
  category: "text",
  icon: "txEmoji",
  slug: {
    tr: "emoji-cikar",
    en: "extract-emoji"
  },
  name: {
    tr: "Emojileri çıkar ve say",
    en: "Extract and count emoji"
  },
  summary: {
    tr: "Metinde hangi emojiler kaç kez geçiyor",
    en: "Which emoji appear in a text, and how often"
  },
  keywords: {
    tr: [
      "emoji say",
      "emoji listesi",
      "kullanılan emojiler"
    ],
    en: [
      "extract emoji",
      "count emoji",
      "emoji frequency"
    ]
  },
  howItWorks: {
    tr: "Metindeki emojiler bulunur ve en çoktan aza sayılarıyla listelenir; ten rengi ve bayrak gibi birleşik emojiler tek emoji olarak sayılır. Yorum ve mesaj analizleri için.",
    en: "Finds the emoji in a text and lists them with counts, most used first; combined emoji like skin tones and flags count as one. For analysing comments and messages."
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

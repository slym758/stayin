import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-accents",
  category: "text",
  icon: "txAccent",
  slug: {
    tr: "aksan-isaretlerini-kaldir",
    en: "remove-accents"
  },
  name: {
    tr: "Aksan işaretlerini kaldır",
    en: "Remove accents"
  },
  summary: {
    tr: "é, ñ, ø gibi harfleri düz Latin harfe çevir",
    en: "Turn é, ñ, ø and friends into plain letters"
  },
  keywords: {
    tr: [
      "aksan kaldır",
      "şapkalı harf",
      "özel harfleri düzelt"
    ],
    en: [
      "remove accents",
      "strip diacritics",
      "remove diacritics"
    ]
  },
  howItWorks: {
    tr: "Metindeki aksanlı ve özel harfler (é, ñ, å, ł, ø, ß…) en yakın düz Latin karşılığına çevrilir. Türkçe harfleri olduğu gibi bırakmayı seçebilirsin. URL, dosya adı ve arama için.",
    en: "Accented and special letters (é, ñ, å, ł, ø, ß…) become their nearest plain Latin letters. You can choose to leave Turkish letters as they are. For URLs, file names and search."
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

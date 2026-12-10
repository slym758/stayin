import { defineTool } from "@/core/define";

export default defineTool({
  id: "reverse-text",
  category: "text",
  icon: "txRevText",
  slug: {
    tr: "metni-ters-cevir",
    en: "reverse-text"
  },
  name: {
    tr: "Metni ters çevir",
    en: "Reverse text"
  },
  summary: {
    tr: "Harfleri, kelime sırasını ya da her kelimeyi tersine çevir",
    en: "Reverse letters, word order or each word"
  },
  keywords: {
    tr: [
      "yazıyı ters çevir",
      "tersten yazma",
      "ayna yazı"
    ],
    en: [
      "reverse text",
      "backwards text",
      "reverse words"
    ]
  },
  howItWorks: {
    tr: "Metni yaz ve neyin ters çevrileceğini seç: tüm harfler (\"abc\" → \"cba\"), kelime sırası ya da her kelimenin kendi harfleri. Emoji ve birleşik karakterler bozulmadan çevrilir; satırlar yerinde kalır.",
    en: "Type text and choose what to reverse: all characters (\"abc\" → \"cba\"), word order, or the letters within each word. Emoji and combined characters stay intact and lines keep their place."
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

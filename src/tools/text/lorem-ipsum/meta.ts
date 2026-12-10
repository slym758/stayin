import { defineTool } from "@/core/define";

export default defineTool({
  id: "lorem-ipsum",
  category: "text",
  icon: "lorem",
  slug: {
    tr: "lorem-ipsum-olusturucu",
    en: "lorem-ipsum-generator"
  },
  name: {
    tr: "Lorem ipsum oluşturucu",
    en: "Lorem ipsum generator"
  },
  summary: {
    tr: "Tasarımlar için istediğin uzunlukta yer tutucu metin",
    en: "Placeholder text of any length for designs"
  },
  keywords: {
    tr: [
      "lorem ipsum",
      "yer tutucu metin",
      "örnek metin",
      "dummy text"
    ],
    en: [
      "lorem ipsum generator",
      "placeholder text",
      "dummy text",
      "filler text"
    ]
  },
  howItWorks: {
    tr: "Paragraf, cümle ya da kelime sayısını seç; metin anında üretilir. Klasik Latince 'Lorem ipsum' ya da Türkçe kelimelerden oluşan ama anlamsız bir metin seçebilirsin; Türkçe seçenek, ç ve ğ gibi harflerin yazı tipinde nasıl durduğunu görmek için kullanışlıdır. Çıktıyı <p> etiketleriyle de alabilirsin.",
    en: "Choose how many paragraphs, sentences or words; the text appears instantly. Pick classic Latin 'Lorem ipsum' or meaningless text made of Turkish words, which is handy for checking how letters like ç and ğ look in a font. You can also get the output wrapped in <p> tags."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown"
    ],
    produces: []
  },
  chainable: false
});

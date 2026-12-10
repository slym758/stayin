import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-repeater",
  category: "text",
  icon: "txRepeat",
  slug: {
    tr: "metin-tekrarla",
    en: "text-repeater"
  },
  name: {
    tr: "Metin tekrarlayıcı",
    en: "Text repeater"
  },
  summary: {
    tr: "Bir metni istediğin kadar çoğalt",
    en: "Repeat text as many times as you like"
  },
  keywords: {
    tr: [
      "yazı çoğalt",
      "metni tekrarla",
      "kelime tekrar"
    ],
    en: [
      "text repeater",
      "repeat text",
      "duplicate text"
    ]
  },
  howItWorks: {
    tr: "Metni yaz, tekrar sayısını (en çok 10.000) ve ayırıcıyı seç: yeni satır, boşluk, virgül ya da hiçbiri. İstersen her tekrarın başına sıra numarası eklenir. Test verisi ve şablon doldurmak için.",
    en: "Type text, pick how many times (up to 10,000) and a separator: new line, space, comma or none. Optionally number each copy. For test data and filling templates."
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

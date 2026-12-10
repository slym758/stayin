import { defineTool } from "@/core/define";

export default defineTool({
  id: "line-break-formatter",
  category: "social",
  icon: "soLineBreak",
  slug: {
    tr: "instagram-satir-boslugu",
    en: "instagram-line-breaks"
  },
  name: {
    tr: "Instagram satır boşluğu koruyucu",
    en: "Instagram line break formatter"
  },
  summary: {
    tr: "Boş satırlar ve girintiler paylaşınca kaybolmasın",
    en: "Keep blank lines and indents when you post"
  },
  keywords: {
    tr: [
      "instagram boşluk",
      "instagram alt satır",
      "açıklama paragraf"
    ],
    en: [
      "instagram line breaks",
      "caption spacing",
      "blank lines instagram"
    ]
  },
  howItWorks: {
    tr: "Instagram ve bazı platformlar boş satırları ve baştaki boşlukları siler. Açıklamanı yaz; boş satırlara görünmez bir karakter, girintilere bölünmez boşluk konur. Çıktıyı kopyalayıp yapıştırdığında paragrafların olduğu gibi kalır.",
    en: "Instagram and some other apps remove blank lines and leading spaces. Write your caption and blank lines get an invisible character and indents non-breaking spaces. Copy the result and your paragraphs stay as written."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});

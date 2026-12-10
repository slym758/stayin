import { defineTool } from "@/core/define";

export default defineTool({
  id: "upside-down-text",
  category: "text",
  icon: "flip",
  slug: {
    tr: "ters-yazi",
    en: "upside-down-text"
  },
  name: {
    tr: "Ters yazı",
    en: "Upside down text"
  },
  summary: {
    tr: "Metni baş aşağı çevir: ıʎzɐʎ sɹǝʇ",
    en: "Flip text upside down: ʇxǝʇ uʍop ǝpısdn"
  },
  keywords: {
    tr: [
      "ters yazı",
      "baş aşağı yazı",
      "tersten yazı"
    ],
    en: [
      "upside down text",
      "flip text",
      "rotate text 180"
    ]
  },
  howItWorks: {
    tr: "Her harf baş aşağı görünen bir Unicode benzeriyle değiştirilir ve sıra tersine çevrilir; telefonu ters çevirince okunur. Aksanlar çevrilemediği için atılır. Eğlenceli mesajlar ve kullanıcı adları için.",
    en: "Each letter is swapped for an upside-down Unicode look-alike and the order reversed, so it reads when you turn your phone over. Accents can't be flipped and are dropped. For fun messages and usernames."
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

import { defineTool } from "@/core/define";

export default defineTool({
  id: "small-caps-text",
  category: "text",
  icon: "case",
  slug: {
    tr: "kucuk-buyuk-harf-yazi",
    en: "small-caps-text"
  },
  name: {
    tr: "Küçük büyük harf yazı",
    en: "Small caps text"
  },
  summary: {
    tr: "sᴍᴀʟʟ ᴄᴀᴘs biçiminde Unicode yazı",
    en: "sᴍᴀʟʟ ᴄᴀᴘs Unicode text"
  },
  keywords: {
    tr: [
      "küçük büyük harf",
      "small caps",
      "zarif yazı"
    ],
    en: [
      "small caps text",
      "small caps generator",
      "tiny caps"
    ]
  },
  howItWorks: {
    tr: "Küçük harfler, küçük boyutlu büyük harf görünümündeki Unicode harfleriyle (ᴀ, ʙ, ᴄ…) değiştirilir; büyük harfler olduğu gibi kalır. Zarif başlıklar ve biyografiler için. Türkçe harflerin aksanları korunur.",
    en: "Lowercase letters are swapped for Unicode letters that look like small capitals (ᴀ, ʙ, ᴄ…); capitals stay as they are. For elegant headings and bios. Accents are preserved."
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

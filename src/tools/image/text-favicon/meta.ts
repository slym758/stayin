import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-favicon",
  category: "image",
  icon: "letter",
  slug: {
    tr: "harften-favicon",
    en: "text-favicon-generator"
  },
  name: {
    tr: "Harften favicon yap",
    en: "Letter favicon generator"
  },
  summary: {
    tr: "Bir harf ya da emojiden sitenin favicon paketini oluştur",
    en: "Make your site's favicon pack from a letter or emoji"
  },
  keywords: {
    tr: [
      "harf favicon",
      "yazıdan favicon",
      "emoji favicon",
      "basit logo ikonu"
    ],
    en: [
      "text favicon",
      "letter favicon",
      "emoji favicon",
      "initials icon"
    ]
  },
  howItWorks: {
    tr: "Bir ya da iki harf (veya bir emoji) yaz, şekli (kare, yuvarlatılmış, daire), renkleri ve yazı tipini seç. Tek tıkla favicon.ico, 16/32 piksel PNG'ler, Apple ikonu, 192/512 piksellik PWA ikonları, site.webmanifest ve <head> kodunu içeren ZIP iner. Logon hazır değilken siteni tanınır kılmanın en hızlı yolu.",
    en: "Type one or two letters (or an emoji) and choose the shape (square, rounded, circle), colours and font. One click downloads a ZIP with favicon.ico, 16/32 px PNGs, the Apple icon, 192/512 px PWA icons, site.webmanifest and the <head> code. The quickest way to make your site recognisable before a logo exists."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/x-icon"
    ]
  },
  chainable: false
});

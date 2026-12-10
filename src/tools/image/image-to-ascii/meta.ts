import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-to-ascii",
  category: "image",
  icon: "ascii",
  slug: {
    tr: "resimden-ascii-sanati",
    en: "image-to-ascii"
  },
  name: {
    tr: "Resimden ASCII sanatı",
    en: "Image to ASCII art"
  },
  summary: {
    tr: "Fotoğrafı harflerle çizilmiş bir metin sanatına dönüştür",
    en: "Turn a photo into art drawn with text characters"
  },
  keywords: {
    tr: [
      "ascii sanatı",
      "resmi yazıya çevir",
      "metin resmi",
      "ascii art"
    ],
    en: [
      "ascii art",
      "image to text art",
      "ascii converter",
      "text picture"
    ]
  },
  howItWorks: {
    tr: "Resim, her biri bir karaktere denk gelen küçük hücrelere bölünür; koyu hücreler yoğun karakterlerle (@, #), açık olanlar seyrek karakterlerle (., :) gösterilir. Genişliği 20 ile 240 karakter arasında ayarla, dört karakter setinden birini seç ve koyu zeminler için tersine çevir. Sonucu kopyalayabilir ya da TXT olarak indirebilirsin; kod yorumları, README dosyaları ve terminal için eğlenceli.",
    en: "The image is split into small cells, one per character; dark cells get dense characters (@, #) and light ones sparse ones (., :). Set the width from 20 to 240 characters, pick one of four character sets and invert for dark backgrounds. Copy the result or download it as TXT; fun for code comments, READMEs and terminals."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp",
      "image/avif"
    ],
    produces: [],
    multiple: false
  },
  chainable: false
});

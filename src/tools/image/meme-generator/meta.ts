import { defineTool } from "@/core/define";

export default defineTool({
  id: "meme-generator",
  category: "image",
  icon: "smile",
  slug: {
    tr: "caps-yap",
    en: "meme-generator"
  },
  name: {
    tr: "Caps / meme yap",
    en: "Meme generator"
  },
  summary: {
    tr: "Resmin üstüne ve altına klasik meme yazısı ekle",
    en: "Add classic meme text to the top and bottom of an image"
  },
  keywords: {
    tr: [
      "caps yap",
      "meme yap",
      "komik resim",
      "caps oluştur",
      "meme yazısı"
    ],
    en: [
      "meme generator",
      "make a meme",
      "meme maker",
      "impact font meme"
    ]
  },
  howItWorks: {
    tr: "Kendi resmini bırak, üst ve alt yazıyı gir; yazılar klasik tarzda kalın, beyaz ve siyah konturlu olarak yerleşir. Uzun cümleler otomatik olarak satırlara bölünür, yazı boyutu kaydırıcıyla ayarlanır. Büyük harf ve yazı tipi tercihe bağlı. Hazır şablon yok, telif sorunu yaşamazsın: kendi fotoğrafından meme üretirsin.",
    en: "Drop your own image and type the top and bottom lines; they are set in the classic style, bold white with a black outline. Long sentences wrap automatically and a slider sets the size. Upper case and font are optional. There are no stock templates, so no copyright worries: you make memes from your own photos."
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
    produces: [
      "image/*"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

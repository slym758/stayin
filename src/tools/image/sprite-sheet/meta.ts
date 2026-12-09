import { defineTool } from "@/core/define";

export default defineTool({
  id: "sprite-sheet",
  category: "image",
  icon: "sprite",
  slug: {
    tr: "sprite-sayfasi-olustur",
    en: "sprite-sheet-generator"
  },
  name: {
    tr: "Sprite sayfası oluştur",
    en: "Sprite sheet generator"
  },
  summary: {
    tr: "İkonları tek PNG'de topla, hazır CSS sınıflarıyla birlikte",
    en: "Pack icons into one PNG with ready-made CSS classes"
  },
  keywords: {
    tr: [
      "sprite sheet",
      "css sprite",
      "ikon birleştir",
      "oyun sprite"
    ],
    en: [
      "sprite sheet generator",
      "css sprites",
      "combine icons",
      "game sprite sheet"
    ]
  },
  howItWorks: {
    tr: "Resimler en büyüğünün boyutundaki eşit hücrelere sırayla yerleştirilir. sprite.png'nin yanında her resim için genişlik, yükseklik ve background-position içeren bir sprite.css ve örnek bir HTML dosyası üretilir; sınıf adları dosya adlarından türetilir (.icon-kedi gibi). Oyun animasyon kareleri ve web ikon setleri için uygundur.",
    en: "Images are placed in order into equal cells the size of the largest one. Alongside sprite.png you get sprite.css with each image's width, height and background-position, plus a sample HTML file; class names come from the file names (like .icon-cat). Suited to game animation frames and web icon sets."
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
      "image/png",
      "text/css"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

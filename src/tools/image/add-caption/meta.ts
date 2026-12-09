import { defineTool } from "@/core/define";

export default defineTool({
  id: "add-caption",
  category: "image",
  icon: "captions",
  slug: {
    tr: "resme-altyazi-ekle",
    en: "add-caption-to-image"
  },
  name: {
    tr: "Resme altyazı şeridi ekle",
    en: "Add a caption band"
  },
  summary: {
    tr: "Resmin altına ya da üstüne yazılı bir renk şeridi ekle",
    en: "Add a coloured band with text below or above an image"
  },
  keywords: {
    tr: [
      "altyazı ekle",
      "resim açıklaması",
      "fotoğraf notu",
      "resme başlık"
    ],
    en: [
      "add caption",
      "photo caption",
      "image caption band",
      "label image"
    ]
  },
  howItWorks: {
    tr: "Resmin üzeri kapanmaz: altına ya da üstüne yeni bir şerit eklenir ve yazı oraya yazılır. Şeridin yüksekliği yazının uzunluğuna göre kendiliğinden ayarlanır. Yer, hizalama, yazı tipi, yazı ve şerit rengi seçilebilir. Ürün etiketleri, haber görselleri, sunum ekran görüntüleri ve anı fotoğrafları için uygundur.",
    en: "The image is never covered: a new band is added below or above and the text goes there. The band's height adjusts to the length of the text. Place, alignment, font, text and band colours are adjustable. Good for product labels, news images, presentation screenshots and keepsake photos."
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

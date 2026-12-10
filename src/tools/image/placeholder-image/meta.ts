import { defineTool } from "@/core/define";

export default defineTool({
  id: "placeholder-image",
  category: "image",
  icon: "placeholder",
  slug: {
    tr: "yer-tutucu-resim",
    en: "placeholder-image"
  },
  name: {
    tr: "Yer tutucu resim",
    en: "Placeholder image"
  },
  summary: {
    tr: "Tasarım ve geliştirme için istediğin ölçüde örnek resim üret",
    en: "Make sample images of any size for design and development"
  },
  keywords: {
    tr: [
      "yer tutucu resim",
      "örnek görsel",
      "dummy resim",
      "boş resim oluştur"
    ],
    en: [
      "placeholder image",
      "dummy image",
      "sample image generator",
      "image size mockup"
    ]
  },
  howItWorks: {
    tr: "Genişlik ve yüksekliği gir ya da hazır ölçülerden seç; üzerinde ölçüsü (ya da kendi yazın) yazan, çapraz çizgili bir yer tutucu resim çizilir. Renkler ayarlanabilir, PNG, JPG ya da WebP olarak indirilir. Gerçek görseller hazır olmadan sayfa düzenini denemek ve bir alana hangi ölçüde resim gerektiğini göstermek için kullanılır.",
    en: "Enter a width and height or pick a preset; a placeholder with crossed lines and its size (or your own text) is drawn. Colours are adjustable and it downloads as PNG, JPG or WebP. Use it to try out layouts before real images exist and to show what size an image slot needs."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  chainable: false
});

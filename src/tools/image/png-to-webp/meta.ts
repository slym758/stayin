import { defineTool } from "@/core/define";

export default defineTool({
  id: "png-to-webp",
  category: "image",
  icon: "convert",
  slug: {
    tr: "png-webp-donustur",
    en: "png-to-webp"
  },
  name: {
    tr: "PNG'den WebP'ye",
    en: "PNG to WebP"
  },
  summary: {
    tr: "PNG resimleri WebP biçimine çevir, tek tek ya da toplu",
    en: "Convert PNG images to WebP, one or many"
  },
  keywords: {
    tr: [
      "png webp",
      "png to webp",
      "png webp çevir",
      "png dosyasını webp yap"
    ],
    en: [
      "png to webp",
      "convert png to webp",
      "png webp converter",
      "png 2 webp"
    ]
  },
  howItWorks: {
    tr: "WebP saydamlığı korurken PNG'den çok daha küçük dosyalar üretebilir. Web sitelerindeki ikonlar, ürün görselleri ve ekran görüntüleri için ideal bir geçiştir. Kalite %100'de bile genelde PNG'den küçüktür.",
    en: "WebP keeps transparency while producing much smaller files than PNG. An ideal switch for icons, product images and screenshots on websites. Even at 100% quality it is usually smaller than PNG."
  },
  io: {
    accepts: [
      "image/png"
    ],
    produces: [
      "image/webp"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});

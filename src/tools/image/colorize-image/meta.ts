import { defineTool } from "@/core/define";

export default defineTool({
  id: "colorize-image",
  category: "image",
  icon: "brush",
  slug: {
    tr: "resmi-renklendir",
    en: "colorize-image"
  },
  name: {
    tr: "Resmi tek renge boya",
    en: "Colorize image"
  },
  summary: {
    tr: "Bütün resmi seçtiğin tek bir renge boya",
    en: "Tint the whole image with one colour"
  },
  keywords: {
    tr: [
      "renklendir",
      "tek renk",
      "renk tonu ver",
      "monokrom"
    ],
    en: [
      "colorize",
      "tint image",
      "monochrome colour",
      "colour overlay"
    ]
  },
  howItWorks: {
    tr: "Fotoğrafın ışık ve gölgesi korunur, renk bilgisi seçtiğin renkle değiştirilir: koyu yerler rengin koyu, açık yerler açık tonunu alır. Bir seri görseli marka rengiyle bütünleştirmek ya da web sitesi başlığı için sakin bir arka plan üretmek için kullan.",
    en: "The light and shade of the photo stay, while its colour is replaced by the one you pick: dark areas take a deep shade, light areas a pale one. Use it to unify a set of images with a brand colour or to make a calm banner background."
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

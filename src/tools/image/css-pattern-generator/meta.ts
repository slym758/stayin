import { defineTool } from "@/core/define";

export default defineTool({
  id: "css-pattern-generator",
  category: "image",
  icon: "pattern",
  slug: {
    tr: "css-desen-olustur",
    en: "css-pattern-generator"
  },
  name: {
    tr: "CSS arka plan deseni",
    en: "CSS background pattern"
  },
  summary: {
    tr: "Sitene yapıştırabileceğin hafif, resimsiz CSS desen kodu üret",
    en: "Make light, file-free CSS pattern code for your site"
  },
  keywords: {
    tr: [
      "css desen",
      "css arka plan",
      "svg desen kodu",
      "background-image desen"
    ],
    en: [
      "css pattern",
      "css background pattern",
      "svg pattern css",
      "pattern background code"
    ]
  },
  howItWorks: {
    tr: "Desen, CSS'e gömülü küçük bir SVG olarak üretilir: ayrı bir resim dosyası gerekmez, birkaç yüz bayt tutar ve her ekranda keskin görünür. Türü, ölçeği ve renkleri ayarla, alttaki kodu kopyalayıp bir öğenin stiline yapıştır. Aynı deseni istersen resim olarak da indirebilirsin.",
    en: "The pattern is made as a tiny SVG embedded in CSS: no separate image file, a few hundred bytes, sharp on every screen. Set the type, scale and colours, copy the code below and paste it into an element's style. You can also download the same pattern as an image."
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

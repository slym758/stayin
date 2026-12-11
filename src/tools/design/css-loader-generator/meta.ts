import { defineTool } from "@/core/define";

export default defineTool({
  id: "css-loader-generator",
  category: "design",
  icon: "dsLoader",
  slug: {
    tr: "css-yukleniyor-animasyonu",
    en: "css-loader-generator"
  },
  name: {
    tr: "CSS yükleniyor animasyonu",
    en: "CSS loader generator"
  },
  summary: {
    tr: "Halka, nokta, çubuk ve nabız spinner'ları",
    en: "Ring, dots, bars and pulse spinners"
  },
  keywords: {
    tr: [
      "loading animasyonu",
      "spinner css",
      "yükleniyor ikonu"
    ],
    en: [
      "css loader",
      "css spinner",
      "loading animation"
    ]
  },
  howItWorks: {
    tr: "Tür, boyut, renk ve hız seç; JavaScript'siz, saf CSS yükleniyor animasyonu canlı önizlenir. HTML ve CSS birlikte kopyalanır; görsel ya da kütüphane gerekmez.",
    en: "Choose a style, size, colour and speed and preview a pure-CSS loading animation, no JavaScript. HTML and CSS copy together; no images or libraries needed."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

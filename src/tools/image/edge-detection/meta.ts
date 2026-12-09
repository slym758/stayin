import { defineTool } from "@/core/define";

export default defineTool({
  id: "edge-detection",
  category: "image",
  icon: "scanline",
  slug: {
    tr: "kenar-bulma",
    en: "edge-detection"
  },
  name: {
    tr: "Kenar bulma",
    en: "Edge detection"
  },
  summary: {
    tr: "Resmin çizgilerini ve hatlarını ortaya çıkar",
    en: "Reveal the lines and outlines of an image"
  },
  keywords: {
    tr: [
      "kenar algılama",
      "sobel",
      "çizgi çıkar",
      "boyama sayfası",
      "anahat"
    ],
    en: [
      "edge detection",
      "sobel",
      "outline",
      "line art",
      "colouring page"
    ]
  },
  howItWorks: {
    tr: "Sobel operatörü her noktada parlaklığın ne kadar hızlı değiştiğini ölçer; hızlı değişim kenar demektir. Koyu zeminde parlayan çizgiler ya da beyaz zeminde koyu çizgiler alabilirsin; ikincisi çocuklar için boyama sayfası ya da çizime referans hazırlamak için birebirdir.",
    en: "The Sobel operator measures how fast brightness changes at each point; fast change means an edge. Get glowing lines on black or dark lines on white, which works nicely as a colouring page or a tracing reference."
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

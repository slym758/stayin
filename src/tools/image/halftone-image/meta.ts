import { defineTool } from "@/core/define";

export default defineTool({
  id: "halftone-image",
  category: "image",
  icon: "dots",
  slug: {
    tr: "yarim-ton-efekti",
    en: "halftone-generator"
  },
  name: {
    tr: "Yarım ton (nokta) efekti",
    en: "Halftone generator"
  },
  summary: {
    tr: "Çizgi roman ve gazete baskısındaki nokta desenini oluştur",
    en: "Comic book and newspaper dot screens"
  },
  keywords: {
    tr: [
      "halftone",
      "yarım ton",
      "nokta efekti",
      "çizgi roman efekti",
      "pop art"
    ],
    en: [
      "halftone",
      "dot pattern",
      "comic effect",
      "newsprint",
      "pop art"
    ]
  },
  howItWorks: {
    tr: "Resim eşit kareli bir ızgaraya bölünür; her karenin ortalama koyuluğu, ortasına çizilen noktanın büyüklüğünü belirler. Uzaktan bakınca göz noktaları yeniden gri tonlara birleştirir. Renkli nokta seçeneğiyle pop-art posterleri gibi her nokta kendi rengini taşır.",
    en: "The image is split into an even grid of cells; each cell's average darkness sets the size of the dot drawn in its centre. From a distance the eye blends the dots back into tones. With coloured dots on, each dot keeps its own colour, like a pop-art poster."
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

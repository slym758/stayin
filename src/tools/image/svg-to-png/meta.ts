import { defineTool } from "@/core/define";

export default defineTool({
  id: "svg-to-png",
  category: "image",
  icon: "svg",
  slug: {
    tr: "svg-png-donustur",
    en: "svg-to-png"
  },
  name: {
    tr: "SVG'den PNG'ye",
    en: "SVG to PNG"
  },
  summary: {
    tr: "Vektör SVG'yi istediğin boyutta keskin bir PNG'ye çevir",
    en: "Rasterise a vector SVG to a crisp PNG at any size"
  },
  keywords: {
    tr: [
      "svg png",
      "svg dönüştür",
      "vektörü resme çevir",
      "svg indir png"
    ],
    en: [
      "svg to png",
      "convert svg",
      "rasterize svg",
      "svg png converter"
    ]
  },
  howItWorks: {
    tr: "SVG vektör olduğu için her boyutta keskin kalır; sen hangi genişliği seçersen PNG o çözünürlükte, bulanıklık olmadan çizilir. Yükseklik oran korunarak hesaplanır. Arka planı saydam bırakabilir ya da beyaz yapabilirsin. Çizim tarayıcının kendi SVG motoruyla, yazı tipleri ve stillerle birlikte yapılır.",
    en: "Because SVG is vector it stays sharp at any size: the PNG is drawn at whatever width you choose, with no blur. Height follows the aspect ratio. Keep the background transparent or make it white. Drawing uses your browser's own SVG engine, fonts and styles included."
  },
  io: {
    accepts: [
      "image/svg+xml"
    ],
    produces: [
      "image/png"
    ],
    multiple: true
  },
  chainable: true
});

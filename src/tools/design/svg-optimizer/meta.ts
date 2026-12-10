import { defineTool } from "@/core/define";

export default defineTool({
  id: "svg-optimizer",
  category: "design",
  icon: "dsSvg",
  slug: {
    tr: "svg-kucult",
    en: "svg-optimizer"
  },
  name: {
    tr: "SVG küçült ve temizle",
    en: "SVG optimizer"
  },
  summary: {
    tr: "Düzenleyici izlerini, üst veriyi ve fazla ondalıkları sil",
    en: "Strip editor leftovers, metadata and extra decimals"
  },
  keywords: {
    tr: [
      "svg sıkıştır",
      "svg temizle",
      "svg boyut küçült"
    ],
    en: [
      "svg optimizer",
      "minify svg",
      "clean svg code"
    ]
  },
  howItWorks: {
    tr: "SVG kodunu yapıştır ya da dosyayı aç; XML başlığı, yorumlar, başlık ve üst veri, Inkscape/Illustrator/Figma izleri ve boş gruplar silinir, sayılar seçtiğin hassasiyete yuvarlanır. Önce/sonra boyutu ve önizleme gösterilir.",
    en: "Paste SVG code or open a file; the XML header, comments, title and metadata, Inkscape/Illustrator/Figma leftovers and empty groups are removed and numbers rounded to your precision. Size before and after and a preview are shown."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

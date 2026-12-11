import { defineTool } from "@/core/define";

export default defineTool({
  id: "css-triangle-generator",
  category: "design",
  icon: "dsTriangle",
  slug: {
    tr: "css-ucgen-olustur",
    en: "css-triangle-generator"
  },
  name: {
    tr: "CSS üçgen oluşturucu",
    en: "CSS triangle generator"
  },
  summary: {
    tr: "Kenarlık hilesiyle sekiz yönde CSS üçgeni",
    en: "Border-trick CSS triangles in eight directions"
  },
  keywords: {
    tr: [
      "css üçgen",
      "ok işareti css",
      "tooltip oku"
    ],
    en: [
      "css triangle",
      "css arrow",
      "tooltip arrow css"
    ]
  },
  howItWorks: {
    tr: "Yönü, genişliği, yüksekliği ve rengi seç; görselsiz, yalnızca kenarlıklarla çizilen üçgenin CSS'i üretilir. Açılır menü ve ipucu (tooltip) oklarında kullanılır.",
    en: "Pick direction, width, height and colour to get the CSS for a triangle drawn with borders only, no images. Used for dropdown and tooltip arrows."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});

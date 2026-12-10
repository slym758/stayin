import { defineTool } from "@/core/define";

export default defineTool({
  id: "strip-list-markers",
  category: "text",
  icon: "txMarkers",
  slug: {
    tr: "madde-isaretlerini-kaldir",
    en: "remove-bullet-points"
  },
  name: {
    tr: "Madde işaretlerini kaldır",
    en: "Remove bullets and numbering"
  },
  summary: {
    tr: "1. - • [ ] gibi liste işaretlerini temizle",
    en: "Strip 1. - • [ ] style list markers"
  },
  keywords: {
    tr: [
      "madde işareti kaldır",
      "numaraları sil",
      "liste temizle"
    ],
    en: [
      "remove bullet points",
      "remove numbering",
      "strip list markers"
    ]
  },
  howItWorks: {
    tr: "Satır başlarındaki numaralar (1. 2)), harfler (a)), madde işaretleri (- * •) ve yapılacaklar kutuları ([ ] [x]) silinir; satırın girintisi ve içeriği korunur.",
    en: "Removes numbers (1. 2)), letters (a)), bullets (- * •) and checkboxes ([ ] [x]) at the start of lines, keeping indentation and content."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});

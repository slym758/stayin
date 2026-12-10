import { defineTool } from "@/core/define";

export default defineTool({
  id: "reverse-lines",
  category: "text",
  icon: "reverse",
  slug: {
    tr: "satirlari-ters-cevir",
    en: "reverse-lines"
  },
  name: {
    tr: "Satırları ters çevir",
    en: "Reverse lines"
  },
  summary: {
    tr: "Satırların sırasını baştan sona çevir",
    en: "Flip the order of lines, last to first"
  },
  keywords: {
    tr: [
      "satırları ters çevir",
      "listeyi ters sırala",
      "satır sırasını çevir"
    ],
    en: [
      "reverse lines",
      "reverse list order",
      "flip lines"
    ]
  },
  howItWorks: {
    tr: "Son satır başa, ilk satır sona gelir; satırların içeriği değişmez. Kronolojik listeleri (en yeni üstte ↔ en eski üstte) çevirmek, günlük dosyalarını ya da sıralı bir listeyi tersine okumak için kullanışlıdır.",
    en: "The last line moves to the top and the first to the bottom; line contents are unchanged. Handy for flipping chronological lists (newest first ↔ oldest first), log files or any ordered list."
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

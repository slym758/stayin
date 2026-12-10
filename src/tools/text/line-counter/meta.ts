import { defineTool } from "@/core/define";

export default defineTool({
  id: "line-counter",
  category: "text",
  icon: "count",
  slug: {
    tr: "satir-sayaci",
    en: "line-counter"
  },
  name: {
    tr: "Satır sayacı",
    en: "Line counter"
  },
  summary: {
    tr: "Satır, boş satır ve en uzun satır",
    en: "Lines, blank lines and the longest line"
  },
  keywords: {
    tr: [
      "satır sayısı",
      "satır say",
      "kaç satır"
    ],
    en: [
      "line counter",
      "count lines",
      "number of lines"
    ]
  },
  howItWorks: {
    tr: "Toplam satır, boş satır sayısı ve en uzun satırın karakter uzunluğu gösterilir. Kod satırı sınırları (80/120 karakter), CSV satır sayısı ya da liste uzunluğunu kontrol etmek için.",
    en: "Shows total lines, blank lines and the length of the longest line. Check code line limits (80/120 characters), CSV row counts or list length."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown"
    ],
    produces: []
  },
  chainable: false
});

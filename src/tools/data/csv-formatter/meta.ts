import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-formatter",
  category: "data",
  icon: "alignJ",
  slug: {
    tr: "csv-duzenle",
    en: "csv-formatter"
  },
  name: {
    tr: "CSV düzenleyici",
    en: "CSV formatter"
  },
  summary: {
    tr: "Tırnakları, hücre boşluklarını ve satır sonlarını standarda getir",
    en: "Normalize quoting, trim cells and fix line endings"
  },
  keywords: {
    tr: [
      "csv düzelt",
      "csv temizle",
      "csv biçimlendir"
    ],
    en: [
      "csv formatter",
      "clean csv",
      "normalize csv"
    ]
  },
  howItWorks: {
    tr: "Hücre başı/sonu boşlukları kırpılır, kısa satırlar boş hücrelerle tamamlanır, tırnaklama ya sadece gerektiğinde ya her hücrede yapılır ve satır sonları LF ya da Excel'in beklediği CRLF olarak yazılır.",
    en: "Cells are trimmed, short rows padded with empty cells, quoting applied only where needed or on every cell, and line endings written as LF or the CRLF Excel expects."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/csv"
    ]
  },
  chainable: true
});

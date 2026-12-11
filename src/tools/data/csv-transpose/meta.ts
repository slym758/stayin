import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-transpose",
  category: "data",
  icon: "dtTranspose",
  slug: {
    tr: "csv-satir-sutun-cevir",
    en: "csv-transpose"
  },
  name: {
    tr: "CSV satır ⇄ sütun çevir",
    en: "Transpose CSV"
  },
  summary: {
    tr: "Satırları sütuna, sütunları satıra çevir",
    en: "Swap rows and columns"
  },
  keywords: {
    tr: [
      "satır sütun yer değiştir",
      "tablo döndür",
      "csv transpose"
    ],
    en: [
      "transpose csv",
      "swap rows and columns",
      "pivot table rows"
    ]
  },
  howItWorks: {
    tr: "CSV'yi yapıştır; ilk satır ilk sütun olur, ilk sütun ilk satır. Ayırıcı otomatik algılanır ve korunur; eksik hücreler boş bırakılır. Aylara göre yatay tabloları dikeye çevirmek için.",
    en: "Paste CSV; the first row becomes the first column and vice versa. The delimiter is detected and kept and missing cells left empty. For flipping wide month-by-month tables."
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

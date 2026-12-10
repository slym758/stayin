import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-missing",
  category: "data",
  icon: "alert",
  slug: {
    tr: "csv-eksik-veri",
    en: "csv-missing-values"
  },
  name: {
    tr: "Eksik veri analizi",
    en: "Missing value analyzer"
  },
  summary: {
    tr: "Her sütundaki boş hücreleri bir bakışta gör",
    en: "Find empty cells per column at a glance"
  },
  keywords: {
    tr: [
      "eksik veri",
      "boş hücre",
      "csv analiz"
    ],
    en: [
      "missing values",
      "empty cells",
      "csv data quality"
    ]
  },
  howItWorks: {
    tr: "Her sütun için boş hücre sayısı, yüzdesi ve küçük bir çubuk grafiği; az sayıdaysa hangi satırlarda oldukları gösterilir. Toplam boş hücre oranı ve tamamen dolu satır sayısı da hesaplanır. Veri temizliğine nereden başlayacağını gösterir.",
    en: "For each column you get the count and share of empty cells with a small bar, plus the row numbers when there are few. The overall empty share and the number of complete rows are calculated too. Shows where to start cleaning."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
